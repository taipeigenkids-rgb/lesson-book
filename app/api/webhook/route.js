import { supabase } from '@/lib/supabase'
import { NextResponse } from 'next/server'

export async function POST(request) {
  try {
    const body = await request.json()
    const { line_user_id, message } = body

    let { data: student } = await supabase
      .from('students')
      .select('*')
      .eq('line_user_id', line_user_id)
      .single()

    if (!student) {
      const { data: newStudent } = await supabase
        .from('students')
        .insert({ line_user_id })
        .select()
        .single()
      student = newStudent
    }

    if (message.includes('予約')) {
      return NextResponse.json({
        success: true,
        action: 'booking_request',
        student_id: student.id,
        message: '予約リクエストを受け付けました'
      })
    }

    return NextResponse.json({
      success: true,
      action: 'received',
      message: 'メッセージを受け取りました'
    })

  } catch (error) {
    console.error('Webhook error:', error)
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    )
  }
}