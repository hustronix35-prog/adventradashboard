'use server'

import prisma from '@/lib/prisma'

export async function getCalendarEvents() {
    try {
        const [trips, bookings] = await Promise.all([
            prisma.trip.findMany({
                where: {
                    startDate: { not: null },
                    endDate: { not: null },
                    deletedAt: null,
                },
                select: {
                    id: true,
                    title: true,
                    startDate: true,
                    endDate: true,
                }
            }),
            prisma.booking.findMany({
                include: {
                    user: { select: { name: true } },
                    trip: { select: { title: true } }
                }
            })
        ])

        const tripEvents = trips.map(trip => ({
            id: `trip-${trip.id}`,
            title: `Trip: ${trip.title}`,
            start: trip.startDate,
            end: trip.endDate,
            color: 'bg-indigo-100 text-indigo-700 border-indigo-200',
            type: 'trip'
        }))

        const bookingEvents = bookings.map(booking => ({
            id: `booking-${booking.id}`,
            title: `Booking: ${booking.user.name} - ${booking.trip.title}`,
            start: booking.date,
            end: booking.date,
            color: 'bg-green-100 text-green-700 border-green-200',
            type: 'booking'
        }))

        return [...tripEvents, ...bookingEvents]
    } catch (error) {
        console.error('Error fetching calendar events:', error)
        return []
    }
}
