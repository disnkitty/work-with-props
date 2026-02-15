import React from 'react';
import './index.css';

const cardData = [
  {
    title: 'Мокка',
    description: 'Развиваем финтех-продукт для международного рынка',
    date: '24 апреля 2024',
    imageUrl: '/img-1.jpeg',
    tags: ['#финтех', '#международный', '#рынок'],
    archived: false,
  },
  {
    title: 'Деньги Вперед',
    description: 'Фронтенд и бэкенд для сервиса выплат зарплат по запросу',
    date: '16 января 2024',
    imageUrl: '/img-2.jpeg',
    tags: ['#финансы', '#сервис', '#выплаты'],
    archived: false,
  },
  {
    title: 'ResolHR',
    description: 'Помогли HR-tech-стартапу с кастомизацией для VIP-клиентов',
    date: '10 октября 2023',
    imageUrl: '/img-3.jpeg',
    tags: ['#HR', '#кастомизация', '#VIP'],
    archived: true,
  },
  {
    title: 'ActivePlatform',
    description: 'Интеграция Adobe и развитие платформы комплексной подписки',
    date: '10 ноября 2022',
    imageUrl: '/img-4.jpeg',
    tags: ['#интеграция', '#платформа', '#подписка'],
    archived: false,
  },
  {
    title: 'START',
    description: 'Разработали платформу A/B тестов для стримингового сервиса',
    date: '22 сентября 2022',
    imageUrl: '/img-5.jpeg',
    tags: ['#A/B тесты', '#стриминг', '#платформа'],
    archived: false,
  },
  {
    title: 'Mindbox',
    description:
      'Поддерживаем редизайн платформы автоматизированного маркетинга',
    date: '21 сентября 2022',
    imageUrl: '/img-6.jpeg',
    tags: ['#маркетинг', '#редизайн', '#автоматизация'],
    archived: false,
  },
];

export default function CardContainer() {
  return (
    <div className="card-container">
      {cardData.map((card) => (
        <Card key={card.title} obj={card} />
      ))}

      {/* {cardData.map((card) => (
        <Card
          key={card.title}
          title={card.title}
          description={card.description}
          date={card.date}
          imageUrl={card.imageUrl}
          tags={card.tags}
        />
      ))} */}

      {/* <Card
          imageUrl="/img-1.jpeg"
          title="Mindbox"
          description="Поддерживаем редизайн платформы автоматизированного маркетинга"
          date="21 сентября 2022"
          tags={['#маркетинг', '#редизайн', '#автоматизация']}
          archived={false}
        />
       */}
    </div>
  );
}

function Card({obj}) {

  const isArchived = obj.archived
   return (
    <div className={`card ${isArchived ? "archived" : " "}`}>
      <img
        className="card-image"
        src={obj.imageUrl}
        alt={obj.title}
      />
      <div className="card-content">
        <h2 className="card-title">{obj.title}</h2>
        <p className="card-description">{obj.description}</p>
        <p className="card-date">{obj.date}</p>
        <div className="card-tags">
          {obj.tags.map((tag) => (
            <CardTag  key={tag} tag={tag} />
          ))}
        
        </div>
      </div>
    </div>
  );
}
function CardTag({tag}) {
  return <span className="card-tag">{tag}</span>;
}
