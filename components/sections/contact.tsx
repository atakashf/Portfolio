import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa"

export default function Contact() {

  return (

    <section className="section text-center">

      <h2 className="text-4xl font-bold mb-8">
        Let's Connect
      </h2>

      <div className="flex justify-center gap-8 text-3xl">

        <a href="https://github.com/atakashf">
          <FaGithub />
        </a>

        <a href="https://linkedin.com/in/ataka-shafia">
          <FaLinkedin />
        </a>

        <a href="https://wa.me/6285155388761">
          <FaWhatsapp />
        </a>

      </div>

    </section>

  )
}