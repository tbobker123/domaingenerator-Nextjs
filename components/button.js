import Link from 'next/link'

const Button = ({ text, link }) => {
  return (
    <Link href={link} className="btn btn-primary">
      {text}
    </Link>
  )
}
export default Button
