'use client'

import {useRef} from 'react'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import {useStore} from '@/libs/store'

export default function TransitionLink({children, href, className, refProp, onClickEvent, ...props}) {
  const defaultRef = useRef()
  const {isTransitionActive, setIsTransitionActive, setPageToGoTo} = useStore()
  const pathname = usePathname()

  // Extraire un onClick natif si présent pour pouvoir l'exécuter avant la logique de transition
  const { onClick: nativeOnClick, ...restProps } = props

  const handleClick = (e) => {
    e.preventDefault()

    // Exécuter le onClick natif (ex: stopPropagation) si fourni
    if (typeof nativeOnClick === 'function') {
      try { nativeOnClick(e) } catch (err) { console.warn('Erreur in nativeOnClick', err) }
    }

    // Si l'événement a été stoppé (par ex stopPropagation n'empêche pas default),
    // on continue; on vérifie seulement l'état de transition et la route
    if (pathname === href) return
    if (isTransitionActive) return

    // Exécuter l'événement personnalisé si fourni
    onClickEvent && onClickEvent()

    // Stocker la page de destination et démarrer la transition
    setPageToGoTo(href)
    setIsTransitionActive(true)
  }

  return (
    <Link
      ref={refProp ?? defaultRef}
      onClick={handleClick}
      href={href}
      className={className}
      {...restProps}
    >
      {children}
    </Link>
  )
}