# Image Search Engine

A simple image search application built with **HTML**, **CSS**, and **JavaScript** that uses the **Unsplash API** to search and display images based on a user's query.

## Features

- Search for images by keyword
- Display image results in a responsive grid
- Open images on Unsplash by clicking on them
- Load additional images using the **Show More** button
- Clean and responsive user interface

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Unsplash API

## How It Works

1. Enter a search term.
2. Click **Search**.
3. The application fetches images from the Unsplash API.
4. The first 12 images are displayed.
5. Click **Show More** to load the next page of results.

## Project Structure

```
.
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Getting Started

1. Clone the repository.

```bash
git clone https://github.com/Macharia-Ann/image-search-engine.git
```

2. Open the project folder.

3. Open `index.html` in your browser.

> **Note:** You'll need your own Unsplash API Access Key if the existing one is removed or expires.
> ## API Key

This project uses the Unsplash API.

1. Create a developer account at https://unsplash.com/developers
2. Create a new application.
3. Copy your Access Key.
4. Replace:

```javascript
const accessKey = "YOUR_UNSPLASH_ACCESS_KEY";
```

with your own Access Key.

## Future Improvements

- Loading spinner while fetching images
- Error handling for failed API requests
- Image download feature
- Infinite scrolling
- Search history

## License

This project is open source and available under the MIT License.
