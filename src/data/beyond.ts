export interface BeyondItem {
  id: string
  icon: 'camera' | 'cpu' | 'gamepad' | 'book'
  title: string
  text: string
}

export interface BeyondPhoto {
  /** Path under /public, e.g. "photos/photo-1.jpg". */
  src: string
  alt: string
}

/** Your photography: add images to /public/photos and list them here. Empty hides the gallery. */
export const photographyGallery: BeyondPhoto[] = [
  {
    src: 'photos/city-sunset.webp',
    alt: 'Sunset over city buildings with orange light glowing under dark storm clouds',
  },
  {
    src: 'photos/tree-alley.webp',
    alt: 'A park path lined with trees whose branches arch together overhead',
  },
  {
    src: 'photos/f1-model-tyre.webp',
    alt: 'Close-up of a red Formula 1 scale model with a slick tyre and rear wing',
  },
  {
    src: 'photos/bmw-badge.webp',
    alt: 'Close-up of a car badge on glossy red paint, half in sunlight and half in shadow',
  },
  {
    src: 'photos/porsche-badge.webp',
    alt: 'Close-up of a weathered crest badge on a dusty white car bonnet',
  },
]

export const beyondItems: BeyondItem[] = [
  {
    id: 'photography',
    icon: 'camera',
    title: 'Photography',
    text: 'Framing, light and detail: a creative counterweight to code.',
  },
  {
    id: 'hardware',
    icon: 'cpu',
    title: 'PC hardware & technology',
    text: 'Following new hardware and enjoying the puzzle of a good diagnosis.',
  },
  {
    id: 'gaming',
    icon: 'gamepad',
    title: 'Virtual gaming competitions',
    text: 'Friendly competition that rewards focus, strategy and quick decisions.',
  },
  {
    id: 'learning',
    icon: 'book',
    title: 'Continuous independent learning',
    text: 'Courses, documentation and experiments, always one new thing at a time.',
  },
]
