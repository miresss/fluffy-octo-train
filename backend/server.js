const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json()); // Middleware to parse JSON bodies

// Sample data - use 'let' to allow reassignment
let initialData = {
  lists: {
    'list-1': {
      id: 'list-1',
      title: 'To Do',
      cardIds: ['card-1', 'card-2', 'card-3'],
    },
    'list-2': {
      id: 'list-2',
      title: 'In Progress',
      cardIds: ['card-4'],
    },
    'list-3': {
      id: 'list-3',
      title: 'Done',
      cardIds: [],
    },
  },
  cards: {
    'card-1': { id: 'card-1', content: 'Create project structure' },
    'card-2': { id: 'card-2', content: 'Develop the backend' },
    'card-3': { id: 'card-3', content: 'Develop the frontend' },
    'card-4': { id: 'card-4', content: 'Add drag and drop functionality' },
  },
  listOrder: ['list-1', 'list-2', 'list-3'],
};

app.get('/api/board', (req, res) => {
  res.json(initialData);
});

app.post('/api/board', (req, res) => {
  // A simple update - in a real app, you'd have validation and persistence
  const newBoardData = req.body;
  initialData = newBoardData;
  console.log('Board data updated');
  res.status(200).json({ message: 'Board updated successfully' });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});