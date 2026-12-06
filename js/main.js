const PHOTO_COUNT = 25;
const LIKES_MIN = 15;
const LIKES_MAX = 200;
const COMMENTS_MIN = 0;
const COMMENTS_MAX = 30;
const AVATAR_MIN = 1;
const AVATAR_MAX = 6;

const DESCRIPTIONS = [
  'Отличный день для прогулки!',
  'Лучший момент этого года.',
  'Просто красивое фото без фильтров.',
  'Уютный вечер в хорошей компании.',
  'Немного эстетики вам в ленту.',
  'Незабываемые впечатления!'
];

const MESSAGES = [
  'Всё отлично!',
  'В целом всё неплохо. Но не всё.',
  'Когда вы делаете фотографию, хорошо бы убирать палец из кадра. В конце концов это просто непрофессионально.',
  'Моя бабушка случайно чихнула с фотоаппаратом в руках и у неё получилась фотография лучше.',
  'Я поскользнулся на банановой кожуре и уронил фотоаппарат на кота и у меня получилась фотография лучше.',
  'Лица у людей на фотке перекошены, как будто их избивают. Как можно было поймать такой неудачный момент?!'
];

const NAMES = [
  'Артём',
  'Анна',
  'Дмитрий',
  'Елена',
  'Максим',
  'Ольга',
  'Иван',
  'Мария'
];

const getRandomInteger = (min, max) => {
  const lower = Math.ceil(Math.min(min, max));
  const upper = Math.floor(Math.max(min, max));
  const result = Math.random() * (upper - lower + 1) + lower;
  return Math.floor(result);
};

const getRandomArrayElement = (elements) => elements[getRandomInteger(0, elements.length - 1)];

const createIdGenerator = () => {
  let lastGeneratedId = 0;

  return () => {
    lastGeneratedId += 1;
    return lastGeneratedId;
  };
};

const generateCommentId = createIdGenerator();

const createMessage = () => {
  const sentencesCount = getRandomInteger(1, 2);
  const selectedMessages = [];

  while (selectedMessages.length < sentencesCount) {
    const message = getRandomArrayElement(MESSAGES);
    if (!selectedMessages.includes(message)) {
      selectedMessages.push(message);
    }
  }

  return selectedMessages.join(' ');
};

const createComment = () => ({
  id: generateCommentId(),
  avatar: `img/avatar-${getRandomInteger(AVATAR_MIN, AVATAR_MAX)}.svg`,
  message: createMessage(),
  name: getRandomArrayElement(NAMES)
});

const createPhoto = (index) => ({
  id: index,
  url: `photos/${index}.jpg`,
  description: getRandomArrayElement(DESCRIPTIONS),
  likes: getRandomInteger(LIKES_MIN, LIKES_MAX),
  comments: Array.from(
    { length: getRandomInteger(COMMENTS_MIN, COMMENTS_MAX) },
    createComment
  )
});

const createPhotos = () =>
  Array.from({ length: PHOTO_COUNT }, (_, index) => createPhoto(index + 1));

createPhotos();
