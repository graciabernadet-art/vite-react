import { useEffect, useState } from 'react'
import { supabase } from './lib/supabase'

type Question = {
  id: number
  question_number: number
  question_text: string
}

function App() {
  const [questions, setQuestions] = useState<Question[]>([])
  const [message, setMessage] = useState('Connecting to Supabase...')

  useEffect(() => {
    loadQuestions()
  }, [])

  async function loadQuestions() {
    const { data, error } = await supabase
      .from('questions')
      .select('id, question_number, question_text')
      .eq('is_active', true)
      .order('question_number')

    if (error) {
      console.error(error)
      setMessage(`Connection error: ${error.message}`)
      return
    }

    setQuestions(data ?? [])
    setMessage(`Connected. ${data?.length ?? 0} questions found.`)
  }

  return (
    <main style={{ padding: '32px', fontFamily: 'Arial' }}>
      <h1>Quality Week Speed Challenge</h1>

      <p>{message}</p>

      <ol>
        {questions.map((question) => (
          <li key={question.id}>
            {question.question_text}
          </li>
        ))}
      </ol>
    </main>
  )
}

export default App
