import React from 'react'
import { Suspense } from "react";
import PaymentPage from '@/components/Paymentpage'
import { notFound } from "next/navigation"
import connectDb from '@/db/dbconnect'
import User from '@/models/user'
const Username = async ({ params }) => {
 const { username } = await params;
  
  const checkUser = async () => {
    await connectDb()
    let u = await User.findOne(({ username }) )
    if (!u) {
      return notFound()
    }
  }
  await checkUser()



  return (
    <>
      <Suspense fallback={<div className="text-center p-10">Loading...</div>}>
            <PaymentPage username={username} />
        </Suspense>
    </>
  )
}

export default Username
 
export async function generateMetadata({ params }) {
  const { username } = await params;
  return {
    title: `Support ${username} - Get Me A Chai`,
  }
}