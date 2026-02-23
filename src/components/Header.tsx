import spongebob from '../assets/spongebob-logo.png'

export default function Header() {
    return (
        <>
            <header className="header">
                <img
                    src={spongebob}
                />
                <h1>Meme Generator</h1>
            </header>
        </>
    )
}