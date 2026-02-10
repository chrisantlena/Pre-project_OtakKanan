import axios from 'axios';

const OPEN_LIBRARY_URL = 'https://openlibrary.org';

// 1. Fungsi Pencarian
export const searchBooks = async (query, page = 1) => {
    try {
        const response = await axios.get(`${OPEN_LIBRARY_URL}/search.json?q=${encodeURIComponent(query)}&limit=20&page=${page}`);
        return {
            data: response.data.docs.map(book => ({
                id: book.key.replace('/works/', ''), // Ngambil ID Work buat detail
                title: book.title,
                author: book.author_name ? book.author_name.join(', ') : 'Unknown Author',
                cover: book.cover_i
                    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                    : 'https://via.placeholder.com/128x192?text=No+Cover',
                first_publish_year: book.first_publish_year
            })),
            total: response.data.numFound
        };
    } catch (error) {
        console.error("Error searching books:", error);
        return { data: [], total: 0 };
    }
};

// 2. Fungsi Buku Populer
export const getPopularBooks = async (page = 1) => {
    try {
        const offset = (page - 1) * 20;
        const response = await axios.get(`${OPEN_LIBRARY_URL}/subjects/fiction.json?limit=20&offset=${offset}`);
        return {
            data: response.data.works.map(book => ({
                id: book.key.replace('/works/', ''),
                title: book.title,
                author: book.authors ? book.authors.map(a => a.name).join(', ') : 'Unknown Author',
                cover: book.cover_id
                    ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
                    : 'https://via.placeholder.com/128x192?text=No+Cover',
                first_publish_year: book.first_publish_year
            })),
            total: response.data.work_count
        };
    } catch (error) {
        console.error("Error fetching popular books:", error);
        return { data: [], total: 0 };
    }
};

// 3. Fungsi Detail (Yang udah gue perbaiki logic deskripsinya)
export const getBookDetails = async (id) => {
    try {
        // Fetch work details
        const workResponse = await axios.get(`${OPEN_LIBRARY_URL}/works/${id}.json`);
        const data = workResponse.data;

        // Fetch editions to get ISBN and language
        const editionsResponse = await axios.get(`${OPEN_LIBRARY_URL}/works/${id}/editions.json`);
        const editions = editionsResponse.data.entries || [];

        // Get first edition with ISBN and language
        const firstEdition = editions[0] || {};
        const isbn = firstEdition.isbn_13?.[0] || firstEdition.isbn_10?.[0] || null;
        const language = firstEdition.languages?.[0]?.key?.replace('/languages/', '').toUpperCase() || null;

        // Cek deskripsi apakah object atau string biar gak [object Object]
        const description = typeof data.description === 'object'
            ? data.description.value
            : data.description;

        return {
            id: id,
            title: data.title,
            description: description || 'No description available.',
            coverUrl: data.covers && data.covers.length > 0
                ? `https://covers.openlibrary.org/b/id/${data.covers[0]}-L.jpg`
                : null,
            subjects: data.subjects ? data.subjects.slice(0, 10).join(', ') : '',
            subject_places: data.subject_places ? data.subject_places.slice(0, 5).join(', ') : '',
            authors: 'Details available in summary',
            first_publish_year: data.first_publish_year || null,
            isbn: isbn,
            language: language
        };
    } catch (error) {
        console.error("Error fetching book details:", error);
        return null;
    }
};