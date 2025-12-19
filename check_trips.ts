
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    try {
        const trips = await prisma.trip.findMany()
        console.log('Current trips:', trips.map(t => ({ id: t.id, title: t.title })))
    } catch (e) {
        console.error(e)
    } finally {
        await prisma.$disconnect()
    }
}

main()
