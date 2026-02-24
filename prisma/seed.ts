/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import dotenv from 'dotenv';
import {faker} from '@faker-js/faker'

import { PrismaClient } from 'generated/prisma/client';
import { min } from 'class-validator';
dotenv.config();

// Seeding code goes here
const prisma = new PrismaClient()

async function main(){
  
  await prisma.$transaction(async tx=>{
    console.log("----------------------------------------------------------------")
    const corsid: []=await tx.courses.findMany({select:{id:true}})
    for(let i=0; i<15; i++ ){
      await tx.applications.create( {
        data:{
          course_id: faker.helpers.arrayElement(corsid).id,
          price:faker.number.int({min:0, max:10})
        }
      
      })
      console.log("SDFSRGE")
    }
  })
}
main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

