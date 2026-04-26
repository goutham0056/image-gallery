import React, { useState, useEffect } from "react";
import ImageCard from "./components/ImageCard";
import ImageModal from "./components/ImageModal";
import "./App.css";

function App() {
    const [images, setImages] = useState([]);
    const [selectedImage, setSelectedImage] = useState(null);
    const [search, setSearch] = useState("");
    const [darkMode, setDarkMode] = useState(false);
    const [likes, setLikes] = useState({});

    useEffect(() => {
        fetch("https://picsum.photos/v2/list?page=1&limit=12")
            .then((res) => res.json())
            .then((data) => {
                const formatted = data.map((img) => ({
                    id: img.id,
                    url: img.download_url,
                    title: "Photo by " + img.author,
                    description: "Beautiful image from API"
                }));
                setImages(formatted);
            });
    }, []);

    const handleLike = (id) => {
        setLikes((prev) => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const filteredImages = images.filter((img) =>
        img.title.toLowerCase().includes(search.toLowerCase())
    );

    return ( <
        div className = { darkMode ? "app dark" : "app" } >
        <
        h1 > ✨Advanced Image Gallery < /h1>

        { /* Dark mode */ } <
        button className = "toggle-btn"
        onClick = {
            () => setDarkMode(!darkMode) } > { darkMode ? "☀️ Light Mode" : "🌙 Dark Mode" } <
        /button>

        { /* Search */ } <
        input type = "text"
        placeholder = "Search images..."
        className = "search"
        value = { search }
        onChange = {
            (e) => setSearch(e.target.value) }
        />

        { /* Gallery */ } <
        div className = "gallery" > {
            filteredImages.map((img) => ( <
                ImageCard key = { img.id }
                image = { img }
                onClick = { setSelectedImage }
                liked = { likes[img.id] }
                onLike = {
                    () => handleLike(img.id) }
                />
            ))
        } <
        /div>

        { /* Modal */ } <
        ImageModal selected = { selectedImage }
        onClose = {
            () => setSelectedImage(null) }
        /> <
        /div>
    );
}

export default App;