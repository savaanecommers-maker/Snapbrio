import './WhatsAppFloat.css'

export default function WhatsAppFloat() {
  return (
    <a
      href="https://wa.me/919110581825"
      target="_blank"
      rel="noopener noreferrer"
      className="wa-float"
      aria-label="Chat on WhatsApp"
    >
      <div className="wa-float__ring" />
      <div className="wa-float__ring wa-float__ring--2" />
      <svg
        className="wa-float__icon"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 48 48"
        fill="none"
      >
        <path
          fill="#fff"
          d="M24 4C13 4 4 13 4 24c0 3.6 1 7 2.7 10L4 44l10.3-2.7A19.9 19.9 0 0 0 24 44c11 0 20-9 20-20S35 4 24 4Zm0 36.5a16.4 16.4 0 0 1-8.4-2.3l-.6-.4-6.1 1.6 1.6-5.9-.4-.6A16.5 16.5 0 1 1 24 40.5Zm9-12.3c-.5-.3-2.9-1.4-3.4-1.6-.4-.2-.8-.2-1.1.3l-1.5 1.9c-.3.4-.6.4-1.1.1-2.9-1.4-4.8-2.6-6.7-5.8-.5-.9.5-.8 1.4-2.7.2-.4 0-.7-.1-1L19 16.6c-.4-.9-.8-.8-1.1-.8h-.9c-.3 0-.9.1-1.4.7-.5.5-1.8 1.8-1.8 4.3s1.9 5 2.1 5.4c.3.4 3.7 5.7 9 7.9 3.3 1.4 4.6 1.5 6.3 1.3 1-.2 3.1-1.3 3.5-2.5.4-1.2.4-2.3.3-2.5-.2-.2-.5-.3-1-.6Z"
        />
      </svg>
      <span className="wa-float__tooltip">Chat with us</span>
    </a>
  )
}
