import connectDB from './config/db.js';

connectDB(); // Call DB connection function

import contactsRoutes from './routes/contactRoutes.js';
import projectsRoutes from './routes/projectRoutes.js';
import educationsRoutes from './routes/educationRoutes.js';
import usersRoutes from './routes/userRoutes.js';

app.use('/api/contacts', contactsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/qualifications', educationsRoutes);
app.use('/api/users', usersRoutes);
