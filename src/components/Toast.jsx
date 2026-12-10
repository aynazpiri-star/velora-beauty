import { CheckIcon } from './Icons'
import './toast.css'

export default function Toast({ message }) {
  if (!message) return null
  return (
    <div className="toast" role="status">
      <CheckIcon size={15} />
      {message}
    </div>
  )
}
