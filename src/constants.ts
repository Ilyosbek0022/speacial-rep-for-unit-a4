import { Section } from './types';

export const TEST_DATA: Section[] = [
  {
    id: 'grammar-1',
    title: 'Grammar',
    instruction: '1 Choose the correct alternatives.',
    questions: [
      { id: 'g1-1', type: 'choice', instruction: '1 I \'ve got / got blonde hair and a beard.', options: ['\'ve got', 'got'], correctAnswers: ['\'ve got'], isExample: true },
      { id: 'g1-2', type: 'choice', instruction: '2 She haven\'t got / hasn\'t got red hair.', options: ['haven\'t got', 'hasn\'t got'], correctAnswers: ['hasn\'t got'] },
      { id: 'g1-3', type: 'choice', instruction: '3 They not got / haven\'t got any books.', options: ['not got', 'haven\'t got'], correctAnswers: ['haven\'t got'] },
      { id: 'g1-4', type: 'choice', instruction: '4 You \'s got / \'ve got three sisters.', options: ['\'s got', '\'ve got'], correctAnswers: ['\'ve got'] },
      { id: 'g1-5', type: 'choice', instruction: '5 Teresa haven\'t got / hasn\'t got brown eyes.', options: ['haven\'t got', 'hasn\'t got'], correctAnswers: ['hasn\'t got'] },
      { id: 'g1-6', type: 'choice', instruction: '6 Stefan and I has got / have got new phones.', options: ['has got', 'have got'], correctAnswers: ['have got'] },
      { id: 'g1-7', type: 'choice', instruction: '7 Our flat has got / haven\'t got wifi in all the rooms.', options: ['has got', 'haven\'t got'], correctAnswers: ['has got'] },
    ]
  },
  {
    id: 'grammar-2',
    title: 'Grammar',
    instruction: '2 Complete the conversations.',
    questions: [
      { id: 'g2-1', type: 'fill', instruction: '', text: 'A: 1 [blank] you got your phone, Mia?', correctAnswers: ['Have'], isExample: true },
      { id: 'g2-2', type: 'fill', instruction: '', text: 'B: Yes, I [blank].', correctAnswers: ['have'] },
      { id: 'g2-3', type: 'fill', instruction: '', text: 'A: Has his flat [blank] three bedrooms?', correctAnswers: ['got'] },
      { id: 'g2-4', type: 'fill', instruction: '', text: 'B: No, it [blank].', correctAnswers: ['hasn\'t'] },
      { id: 'g2-5', type: 'fill', instruction: '', text: 'It [blank] got two.', correctAnswers: ['has'] },
      { id: 'g2-6', type: 'fill', instruction: '', text: 'A: How many bags [blank] your husband', correctAnswers: ['has'] },
      { id: 'g2-7', type: 'fill', instruction: '', text: '[blank]?', correctAnswers: ['got'] },
      { id: 'g2-8', type: 'fill', instruction: '', text: 'B: He [blank] got two bags, but I', correctAnswers: ['has'] },
      { id: 'g2-9', type: 'fill', instruction: '', text: '[blank] got any.', correctAnswers: ['haven\'t'] },
    ]
  },
  {
    id: 'grammar-3',
    title: 'Grammar',
    instruction: '3 Put the words in the correct order to make sentences.',
    questions: [
      { id: 'g3-1', type: 'order', instruction: '1 film / at / a / watch / cinema / the', words: ['film', 'at', 'a', 'watch', 'cinema', 'the'], correctAnswers: ['Watch a film at the cinema.'], isExample: true },
      { id: 'g3-2', type: 'order', instruction: '2 Indian / try/ food', words: ['Indian', 'try', 'food'], correctAnswers: ['Try Indian food.'] },
      { id: 'g3-3', type: 'order', instruction: '3 a / tea / drink / of / cup', words: ['a', 'tea', 'drink', 'of', 'cup'], correctAnswers: ['Drink a cup of tea.'] },
      { id: 'g3-4', type: 'order', instruction: '4 photos / of / city / take / the', words: ['photos', 'of', 'city', 'take', 'the'], correctAnswers: ['Take photos of the city.'] },
      { id: 'g3-5', type: 'order', instruction: '5 go / don’t / the / to / park', words: ['go', 'don’t', 'the', 'to', 'park'], correctAnswers: ['Don\'t go to the park.'] },
      { id: 'g3-6', type: 'order', instruction: '6 taxi / take / the / a / to / museum', words: ['taxi', 'take', 'the', 'a', 'to', 'museum'], correctAnswers: ['Take a taxi to the museum.'] },
      { id: 'g3-7', type: 'order', instruction: '7 phone / new / a / buy', words: ['phone', 'new', 'a', 'buy'], correctAnswers: ['Buy a new phone.'] },
    ]
  },
  {
    id: 'vocabulary-4',
    title: 'Vocabulary',
    instruction: '4 Complete the sentences with the correct word or words to describe people. The first letter is given.',
    questions: [
      { id: 'v4-1', type: 'fill', instruction: '', text: '1 Tina has got brown [blank] eyes.', correctAnswers: [''], isExample: true },
      { id: 'v4-2', type: 'fill', instruction: '', text: '2 My dad has got g[blank] hair.', correctAnswers: ['rey'] },
      { id: 'v4-3', type: 'fill', instruction: '', text: '3 Her brother has got a b[blank].', correctAnswers: ['eard'] },
      { id: 'v4-4', type: 'fill', instruction: '', text: '4 My grandmother is i[blank] 80s.', correctAnswers: ['n her'] },
      { id: 'v4-5', type: 'fill', instruction: '', text: '5 Sam has got b[blank] hair.', correctAnswers: ['londe', 'rown'] },
      { id: 'v4-6', type: 'fill', instruction: '', text: '6 His sister has got blue e[blank].', correctAnswers: ['yes'] },
      { id: 'v4-7', type: 'fill', instruction: '', text: '7 My friend has got red h[blank].', correctAnswers: ['air'] },
      { id: 'v4-8', type: 'fill', instruction: '', text: '8 Their son is in h[blank] 20s.', correctAnswers: ['is'] },
    ]
  },
  {
    id: 'vocabulary-5',
    title: 'Vocabulary',
    instruction: '5 Match 1–8 with a–h to make words for everyday things.',
    questions: [
      { id: 'v5-1', type: 'fill', instruction: '', text: '1 pass[blank] (e)', correctAnswers: ['port'], isExample: true },
      { id: 'v5-2', type: 'fill', instruction: '', text: '2 tic[blank]', correctAnswers: ['ket'] },
      { id: 'v5-3', type: 'fill', instruction: '', text: '3 sun[blank]', correctAnswers: ['glasses'] },
      { id: 'v5-4', type: 'fill', instruction: '', text: '4 co[blank]', correctAnswers: ['at'] },
      { id: 'v5-5', type: 'fill', instruction: '', text: '5 mon[blank]', correctAnswers: ['ey'] },
      { id: 'v5-6', type: 'fill', instruction: '', text: '6 ke[blank]', correctAnswers: ['ys'] },
      { id: 'v5-7', type: 'fill', instruction: '', text: '7 fo[blank]', correctAnswers: ['od'] },
      { id: 'v5-8', type: 'fill', instruction: '', text: '8 cam[blank]', correctAnswers: ['era'] },
    ]
  },
  {
    id: 'vocabulary-6',
    title: 'Vocabulary',
    instruction: '6 Match the verbs in the box with phrases 1–7.',
    options: ['buy', 'drink', 'go to', 'see', 'take', 'try', 'visit'],
    questions: [
      { id: 'v6-1', type: 'fill', instruction: '', text: '1 [blank] London', correctAnswers: ['go to'], isExample: true },
      { id: 'v6-2', type: 'fill', instruction: '', text: '2 [blank] Japanese food', correctAnswers: ['try'] },
      { id: 'v6-3', type: 'fill', instruction: '', text: '3 [blank] a show', correctAnswers: ['see'] },
      { id: 'v6-4', type: 'fill', instruction: '', text: '4 [blank] Paris', correctAnswers: ['visit'] },
      { id: 'v6-5', type: 'fill', instruction: '', text: '5 [blank] food from the supermarket', correctAnswers: ['buy'] },
      { id: 'v6-6', type: 'fill', instruction: '', text: '6 [blank] tea', correctAnswers: ['drink'] },
      { id: 'v6-7', type: 'fill', instruction: '', text: '7 [blank] photos of my family', correctAnswers: ['take'] },
    ]
  },
  {
    id: 'function-7',
    title: 'Function',
    instruction: '7 Complete the sentences with the words in the box.',
    options: ['at', 'it', 'o’clock', 'past', 'quarter', 'time'],
    questions: [
      { id: 'f7-1', type: 'fill', instruction: '', text: '1 It\'s five [blank].', correctAnswers: ['o\'clock'], isExample: true },
      { id: 'f7-2', type: 'fill', instruction: '', text: '2 What [blank] is your train?', correctAnswers: ['time'] },
      { id: 'f7-3', type: 'fill', instruction: '', text: '3 It\'s [blank] past three.', correctAnswers: ['quarter'] },
      { id: 'f7-4', type: 'fill', instruction: '', text: '4 What time is [blank]?', correctAnswers: ['it'] },
      { id: 'f7-5', type: 'fill', instruction: '', text: '5 Our train is [blank] seven forty-five.', correctAnswers: ['at'] },
      { id: 'f7-6', type: 'fill', instruction: '', text: '6 It\'s half [blank] eleven.', correctAnswers: ['past'] },
      { id: 'f7-match', type: 'cloze', instruction: 'Match sentences 1–6 with categories a–d below.\na Asking for the time: [blank]\nb Saying the time: 1, [blank], [blank]\nc Asking for the time of things: [blank]\nd Saying the time of things: [blank]', correctAnswers: ['4', '3', '6', '2', '5'] },
    ]
  }
];
