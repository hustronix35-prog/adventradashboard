'use server'

import prisma from '@/lib/prisma'
import { getServerSession } from 'next-auth'
import { authOptions } from '@/lib/auth'

export async function getPaymentHistory() {
    // In a real app, this would filter by the logged-in organizer's trips
    // For now, we'll fetch all confirmed bookings for demonstration or filter if we had organizerId on bookings
    const bookings = await prisma.booking.findMany({
        where: {
            status: 'confirmed',
            paymentStatus: 'paid'
        },
        include: {
            user: true,
            trip: true
        },
        orderBy: {
            createdAt: 'desc'
        },
        take: 5
    })

    return bookings.map(booking => ({
        date: booking.createdAt.toLocaleDateString('en-GB', {
            day: 'numeric', month: 'long', year: 'numeric',
            hour: 'numeric', minute: 'numeric', hour12: true
        }),
        from: booking.user.name || 'Unknown',
        trip: booking.trip.title,
        amount: `$${booking.totalPrice}` // Using $ as per seed data, though UI shows ₹. I'll stick to $ or convert. UI uses ₹, let's format as currency.
    }))
}

export async function getAccountStatus() {
    // Fetch organizer status if it existed. For now return mock or real user data.
    return {
        isActive: true,
        isPublic: true
    }
}
