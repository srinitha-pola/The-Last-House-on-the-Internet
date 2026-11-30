import type { Metadata } from 'next'; import './globals.css'; import SoundEffects from './SoundEffects';
export const metadata:Metadata={title:'The Last House on the Internet',description:'Every missing address becomes a room inside the house.'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><SoundEffects />{children}</body></html>}
