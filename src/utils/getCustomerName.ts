import type { Training } from '../types/training'

// Returns the customer's full name, or a fallback label when the training
// has no customer in the shared database.
export function getCustomerName(training: Training): string {
    if (!training.customer) {
        return 'Unknown customer'
    }

    return `${training.customer.firstname} ${training.customer.lastname}`
}