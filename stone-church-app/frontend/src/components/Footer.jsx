const theme = {
  blue: '#1E3A8A'
}

export default function Footer() {
  return (
    <footer style={{padding: '1rem', background: theme.blue, color: 'white'}}>
      <small>© {new Date().getFullYear()} The Stone Church Winnipeg.</small>
    </footer>
  )
}
