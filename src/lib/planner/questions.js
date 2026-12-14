// Every question the planner asks after the first screen, as data.
// The wizard renders whatever is in this list, so trimming or reordering a
// question is an edit here and nothing else. `step` is the wizard screen it
// belongs on; screen 1 is the preferences form that was already there.
//
// source: 'maryam' = a question she asked for, 'extra' = one of the follow-ups
// she approved afterwards. Shown in the UI only as ordering, never as a label.

export const STEPS = [
  { step: 1, title: 'Trip Preferences', blurb: 'Where, when and what you are into.' },
  { step: 2, title: 'Who is coming', blurb: 'The group changes everything about the plan.' },
  { step: 3, title: 'Where and what you eat', blurb: 'The place itself, and how adventurous the table is.' },
  { step: 4, title: 'How you like to travel', blurb: 'The last four, then your plan.' },
]

export const QUESTIONS = [
  {
    id: 'who',
    step: 2,
    source: 'maryam',
    label: 'Who is travelling with you?',
    hint: 'A honeymoon and a trip with three children are not the same trip.',
    type: 'single',
    required: true,
    options: [
      { value: 'alone', label: 'Just me', note: 'You can move fast and change plans' },
      { value: 'couple', label: 'My wife or husband', note: 'Honeymoon or a trip for two' },
      { value: 'family', label: 'Family with children', note: 'Shorter days, earlier nights' },
      { value: 'friends', label: 'Friends', note: 'A group that wants to do things' },
    ],
  },
  {
    id: 'budgetLevel',
    step: 2,
    source: 'maryam',
    label: 'What is your budget level?',
    hint: 'This sets the hotels, the restaurants and how you move between cities.',
    type: 'single',
    required: true,
    options: [
      { value: 'budget', label: 'Budget', note: 'Guesthouses, street food, public transport' },
      { value: 'mid', label: 'Mid-range', note: 'Good three-star hotels and a private driver some days' },
      { value: 'premium', label: 'High', note: 'Boutique hotels, private guides, flights' },
    ],
  },
  {
    id: 'tripKind',
    step: 2,
    source: 'maryam',
    label: 'What kind of trip do you want?',
    hint: 'Pick the one that would disappoint you most to miss.',
    type: 'single',
    required: true,
    options: [
      { value: 'history', label: 'History and ruins', note: 'Temples, tombs, museums' },
      { value: 'sea', label: 'Sea and desert', note: 'Reef, sand, water' },
      { value: 'food', label: 'Food and markets', note: 'Eat your way through' },
      { value: 'art', label: 'Art and architecture', note: 'Buildings, houses, collections' },
      { value: 'mix', label: 'A bit of everything', note: 'One of each' },
    ],
  },
  {
    id: 'govs',
    step: 3,
    source: 'maryam',
    label: 'Which governorate do you want to go to?',
    hint: 'Pick up to three. These start from the cities you chose on the first screen and follow them if you change them.',
    type: 'multi',
    max: 3,
    options: [], // filled from GOVERNORATES in the page
  },
  {
    id: 'food',
    step: 3,
    source: 'maryam',
    label: 'Do you want to try local food?',
    hint: 'It decides whether the plan sends you to a koshary counter or to a hotel restaurant.',
    type: 'single',
    required: true,
    options: [
      { value: 'everyday', label: 'Every day', note: 'Street food, market food, local places' },
      { value: 'some', label: 'Now and then', note: 'A few local meals, otherwise easy' },
      { value: 'familiar', label: 'Keep it familiar', note: 'Nothing too strange' },
    ],
  },
  {
    id: 'firstVisit',
    step: 3,
    source: 'extra',
    label: 'Is this your first time in Egypt?',
    hint: 'A first visit earns the big sights. A return visit earns the ones nobody queues for.',
    type: 'single',
    required: true,
    options: [
      { value: 'first', label: 'First time', note: 'Show me the things I have heard of' },
      { value: 'returning', label: 'I have been before', note: 'Skip the obvious' },
    ],
  },
  {
    id: 'pace',
    step: 4,
    source: 'extra',
    label: 'How full do you want the days?',
    hint: 'Egypt is hot and the sites are big. Two stops a day is a real choice, not a lazy one.',
    type: 'single',
    required: true,
    options: [
      { value: 'relaxed', label: 'Two things a day', note: 'Time to sit down' },
      { value: 'balanced', label: 'Three things a day', note: 'Full but not rushed' },
      { value: 'packed', label: 'Every hour planned', note: 'See as much as possible' },
    ],
  },
  {
    id: 'mobility',
    step: 4,
    source: 'extra',
    label: 'Is anyone in the group unable to walk far?',
    hint: 'Tombs and pyramids mean stairs, sand and standing. We will keep the walking down.',
    type: 'single',
    required: true,
    options: [
      { value: 'none', label: 'No, we are fine', note: 'Steps are not a problem' },
      { value: 'children', label: 'Travelling with children', note: 'Shorter stops, breaks in between' },
      { value: 'elderly', label: 'Someone older with us', note: 'Fewer stairs, more sitting' },
      { value: 'wheelchair', label: 'A wheelchair user', note: 'Step-free only, and we will say where it is not' },
    ],
  },
  {
    id: 'transport',
    step: 4,
    source: 'extra',
    label: 'How will you move between cities?',
    hint: 'The distance between Cairo and Luxor is a flight or a long night on a train.',
    type: 'single',
    required: true,
    options: [
      { value: 'car', label: 'Private car and driver', note: 'Slow, flexible, door to door' },
      { value: 'flight', label: 'Domestic flights', note: 'Fastest, more expensive' },
      { value: 'public', label: 'Public transport and trains', note: 'Cheapest, timetables decide' },
    ],
  },
  {
    id: 'earlyBird',
    step: 4,
    source: 'extra',
    label: 'Early riser or slow start?',
    hint: 'Before 9 the sites are empty and cool. After 10 you share them with everyone.',
    type: 'single',
    required: true,
    options: [
      { value: 'early', label: 'Early, out by 8', note: 'Empty sites, early nights' },
      { value: 'late', label: 'Slow start, out by 10', note: 'Late breakfasts, late evenings' },
      { value: 'mixed', label: 'Early for the big sites only', note: 'A compromise' },
    ],
  },
]

export const questionsFor = (step) => QUESTIONS.filter((q) => q.step === step)
