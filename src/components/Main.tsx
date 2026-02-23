import { useState, useEffect } from 'react'

export default function Main() {

    console.log("render")

    const [meme, setMeme] = useState({
        imageUrl: "http://i.imgflip.com/1bij.jpg",
        topText: "One does not simply",
        bottomText: "Generate a meme"
    })

    function handleTextChange(event: React.ChangeEvent<HTMLInputElement>) {
        setMeme(prev => ({
            ...prev,
            [event.target.name]: event.target.value
        }))
    }

    const [memes, setMemes] = useState<any>([])
    useEffect(() => {
        fetch("https://api.imgflip.com/get_memes")
            .then(res => res.json())
            .then(data => setMemes(data.data.memes))
            .catch(err => console.error(err))
    }, [])

    function getNewMemeUrl() {
        setMeme(prev => ({
            ...prev,
            imageUrl: memes[Math.floor(Math.random() * memes.length)].url
        }))
    }

    return (
        <>
            <main>

                <div className="form">
                    <label>Top Text
                        <input
                            type="text"
                            onChange={handleTextChange}
                            placeholder="One does not simply"
                            name="topText"
                            value={meme.topText}
                        />
                    </label>
                    <label>Bottom Text
                        <input
                            type="text"
                            onChange={handleTextChange}
                            placeholder="Generate a meme"
                            name="bottomText"
                            value={meme.bottomText}
                        />
                    </label>
                    <button onClick={getNewMemeUrl}>Get a new meme image</button>
                </div>

                <div className="meme">
                    <img src={meme.imageUrl} />
                    <span className="top">{meme.topText}</span>
                    <span className="bottom">{meme.bottomText}</span>
                </div>

            </main>
        </>
    )
}