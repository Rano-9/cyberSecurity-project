import { useParams } from 'react-router-dom'

interface DefaultProps {
  title: string
}

const Default = ({ title }: DefaultProps) => {
  const params = useParams()

  return (
    <section className="content">
      <h1>{title}</h1>
      {Object.entries(params).map(([name, value]) => (
        <p key={name}>{name}: {value}</p>
      ))}
    </section>
  )
}

export default Default
