import { useState } from "react"
import Lightbox from "yet-another-react-lightbox"
import { Inline, Thumbnails } from "yet-another-react-lightbox/plugins"
import "yet-another-react-lightbox/plugins/thumbnails.css";
import "yet-another-react-lightbox/styles.css";

interface propsInterface {
    images: string[]
    className?: string
}

export default function CustomGallery ({images, className}: propsInterface) {
    const [galOpen, setGalOpen] = useState(false)

    return (
        <div className={className}>
            <Lightbox
                    plugins={[Inline, Thumbnails]}
                    inline={{style: {width: "100%", maxWidth: "900px", aspectRatio: "3 / 2"}}}
                    slides={images.map((url) => {
                        return {src: url}
                    })}
                    on={{
                        click: () => setGalOpen(true)
                    }}
                />
                <Lightbox
                    slides={images.map((url) => {
                        return {src: url}
                    })}
                    open={galOpen}
                    close={() => setGalOpen(false)}
                />
        </div>
        
    )
}