import React from 'react';

const BookDetailsPage = async({params}) => {
    const {bookId}= await params;
    return (
        <div>
            <h2>Book Details: {bookId}</h2>
        </div>
    );
};

export default BookDetailsPage;