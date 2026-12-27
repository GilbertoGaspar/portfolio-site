import { useState } from 'react';
import Container from 'react-bootstrap/Container';

import Card from './Card';

export default function Carousel({ items: initialItems }) {
  const [items, setItems] = useState(initialItems);

  const handleCardClick = (id) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id
          ? { ...item, selected: !item.selected }
          : { ...item, selected: false }
      )
    );
  };

  return (
    <Container fluid={true}>
      <div className='d-flex flex-wrap justify-content-around'>
        {items.map((item) => (
          <Card item={item} click={handleCardClick} key={item.id} />
        ))}
      </div>
    </Container>
  );
}
