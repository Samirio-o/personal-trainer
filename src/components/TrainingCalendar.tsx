import { useEffect, useState } from 'react'
import FullCalendar from '@fullcalendar/react'
import type { EventInput, EventMountArg } from '@fullcalendar/core'
import Box from '@mui/material/Box'
import dayGridPlugin from '@fullcalendar/daygrid'
import timeGridPlugin from '@fullcalendar/timegrid'
import Alert from '@mui/material/Alert'
import CircularProgress from '@mui/material/CircularProgress'
import Paper from '@mui/material/Paper'
import Typography from '@mui/material/Typography'
import { getTrainings } from '../services/trainingService'
import { getCustomerName } from '../utils/getCustomerName'

// Loads all trainings once and turns each one into a calendar event.
type TrainingCalendarProps = {
    refreshKey?: number,
}

// Loads all trainings and turns each one into a calendar event. Re-runs when
// refreshKey changes, so the calendar updates after adding or deleting a training.
function TrainingCalendar({ refreshKey }: TrainingCalendarProps) {
    const [events, setEvents] = useState<EventInput[]>([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        getTrainings()
            .then(trainings => {
                // The event title shows the activity and the customer's name.
                const calendarEvents = trainings.map(training => ({
                    id: String(training.id),
                    title: `${training.activity} — ${getCustomerName(training)}`,
                    start: training.date,
                }))
                setEvents(calendarEvents)
            })
            .catch((reason: unknown) => {
                const message = reason instanceof Error
                    ? reason.message
                    : 'An unexpected error occurred'
                setError(message)
            })
            .finally(() => setIsLoading(false))
    }, [refreshKey])

    const handleEventDidMount = (info: EventMountArg) => {
        const fullText = info.timeText
            ? `${info.timeText} ${info.event.title}`
            : info.event.title
        info.el.setAttribute('title', fullText)
    }

    return (
        <Paper component="section" elevation={2} sx={{ p: 3, mt: 4 }}>
            <Typography variant="h2" component="h2" gutterBottom>
                Training calendar
            </Typography>

            {isLoading && <CircularProgress aria-label="Loading calendar" />}
            {error && <Alert severity="error">{error}</Alert>}

            {!isLoading && !error && (
                <Box
                    sx={{
                        '& .fc-daygrid-day-frame': {
                            overflowX: 'auto',
                            overflowY: 'hidden',
                        },
                        '& .fc-daygrid-day-events': {
                            minWidth: 'max-content',
                        },
                        '& .fc-daygrid-event-harness': {
                            overflow: 'visible',
                        },
                        '& .fc-daygrid-event': {
                            overflow: 'visible',
                        },
                        '& .fc-event-title': {
                            whiteSpace: 'nowrap',
                        },
                    }}
                >
                    <FullCalendar
                        plugins={[dayGridPlugin, timeGridPlugin]}
                        initialView="dayGridMonth"
                        headerToolbar={{
                            left: 'prev,next today',
                            center: 'title',
                            right: 'dayGridMonth,timeGridWeek,timeGridDay',
                        }}
                        buttonText={{
                            today: 'Today',
                            month: 'Month',
                            week: 'Week',
                            day: 'Day',
                        }}
                        events={events}

                        eventDidMount={handleEventDidMount}
                        height="auto"
                    />
                </Box>
            )}

        </Paper>
    )
}

export default TrainingCalendar