import { useState } from 'react';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Avatar from '@mui/material/Avatar';
import PersonIcon from '@mui/icons-material/Person';
import Alert from '@mui/material/Alert';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function Register() {
  const [form, setForm] = useState({
    tcNo: '',
    username: '',
    name: '',
    email: '',
    password: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    setLoading(true);
    try {
      await api.post('/api/auth/register', {
        tcNo: form.tcNo,
        username: form.username,
        name: form.name,
        email: form.email,
        password: form.password,
      });
      setForm({ tcNo: '', username: '', name: '', email: '', password: '' });
      setSuccess('Registered! Redirecting to login…');
      setTimeout(() => navigate('/login'), 1000);
    } catch (err: any) {
      setError(err?.response?.data?.error || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => setForm({ tcNo: '', username: '', name: '', email: '', password: '' });

  return (
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Paper elevation={4} sx={{ p: 4 }}>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main', mb: 1 }}><PersonIcon /></Avatar>
          <Typography variant="h5">Create Account</Typography>
        </Box>
        <form onSubmit={handleSubmit} noValidate>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2 }}>
            <TextField name="tcNo" label="TC No" value={form.tcNo} onChange={handleChange} required fullWidth />
            <TextField name="username" label="Username" value={form.username} onChange={handleChange} required fullWidth />
            <TextField name="name" label="Name" value={form.name} onChange={handleChange} required fullWidth />
            <TextField name="email" label="Email" type="email" value={form.email} onChange={handleChange} required fullWidth />
            <TextField name="password" label="Password" type="password" value={form.password} onChange={handleChange} required fullWidth />
          </Box>
          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
          {success && <Alert severity="success" sx={{ mt: 2 }}>{success}</Alert>}
          <Box sx={{ display: 'flex', gap: 2, mt: 3, justifyContent: 'flex-end' }}>
            <Button color="secondary" onClick={handleClear} type="button">Clear</Button>
            <Button type="submit" disabled={loading}>{loading ? 'Submitting...' : 'Submit'}</Button>
          </Box>
        </form>
      </Paper>
    </Container>
  );
}


