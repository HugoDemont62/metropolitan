export const metadata = {
  title: 'Contact',
  description: 'Contact - Musée Virtuel'
}

export default function ContactPage(){
  return (
    <main className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4">Contact</h1>
      <p className="mb-2">Pour toute demande, contactez-nous à <a href="mailto:hugodemontpro@gmail.com" className="underline">hugodemontpro@gmail.com</a></p>
      <p>Suivez-nous sur Instagram : <a href="https://instagram.com/demont_hugo" target="_blank" rel="noreferrer" className="underline">@demont_hugo</a></p>
    </main>
  )
}

