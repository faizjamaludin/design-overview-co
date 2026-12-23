import { useState } from 'react'
import PostcodeStateFields from '@/components/shared/PostcodeStateFields'

export default function PostcodeStateFieldsDemo() {
  const [postcode, setPostcode] = useState('')
  const [state, setState] = useState('')
  return (
    <div className="w-full max-w-md">
      <PostcodeStateFields postcode={postcode} state={state} onPostcode={setPostcode} onState={setState} />
    </div>
  )
}
