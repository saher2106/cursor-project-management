import { useEffect, useMemo, useState } from 'react';
import api from '../services/api';
import Container from '@mui/material/Container';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';
import IconButton from '@mui/material/IconButton';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

type Project = {
  id: number;
  type: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  quota: number;
  address: string;
  longitude: number;
  latitude: number;
};

const emptyForm: Omit<Project, 'id'> = {
  type: '',
  title: '',
  description: '',
  startDate: '',
  endDate: '',
  quota: 0,
  address: '',
  longitude: 0,
  latitude: 0,
};

export default function ManageProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState<string | null>(null);

  const paged = useMemo(() => projects.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage), [projects, page, rowsPerPage]);

  const load = async () => {
    const { data } = await api.get('/api/projects');
    setProjects(data);
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async () => {
    setError(null);
    try {
      const payload = { ...form, quota: Number(form.quota), longitude: Number(form.longitude), latitude: Number(form.latitude) };
      if (editing) {
        await api.put(`/api/projects/${editing.id}`, payload);
      } else {
        await api.post('/api/projects', payload);
      }
      setOpen(false);
      setEditing(null);
      setForm(emptyForm);
      await load();
    } catch (e: any) {
      setError(e?.response?.data?.error || 'Failed to save');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this project?')) return;
    await api.delete(`/api/projects/${id}`);
    await load();
  };

  return (
    <Container sx={{ py: 4 }}>
      <Paper>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Title</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Start Date</TableCell>
                <TableCell>End Date</TableCell>
                <TableCell>Quota</TableCell>
                <TableCell>Address</TableCell>
                <TableCell>Longitude</TableCell>
                <TableCell>Latitude</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paged.map((p) => (
                <TableRow key={p.id} hover>
                  <TableCell>{p.id}</TableCell>
                  <TableCell>{p.title}</TableCell>
                  <TableCell sx={{ maxWidth: 240, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.description}</TableCell>
                  <TableCell>{p.type}</TableCell>
                  <TableCell>{new Date(p.startDate).toLocaleDateString()}</TableCell>
                  <TableCell>{new Date(p.endDate).toLocaleDateString()}</TableCell>
                  <TableCell>{p.quota}</TableCell>
                  <TableCell sx={{ maxWidth: 200, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.address}</TableCell>
                  <TableCell>{p.longitude}</TableCell>
                  <TableCell>{p.latitude}</TableCell>
                  <TableCell align="right">
                    <IconButton onClick={() => { setEditing(p); setForm({ ...p, startDate: p.startDate.slice(0, 10), endDate: p.endDate.slice(0, 10) } as any); setOpen(true); }}><EditIcon /></IconButton>
                    <IconButton color="error" onClick={() => handleDelete(p.id)}><DeleteIcon /></IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <TablePagination
          component="div"
          count={projects.length}
          page={page}
          onPageChange={(_e, newPage) => setPage(newPage)}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          labelRowsPerPage="Rows per page"
        />
      </Paper>

      <Fab color="primary" onClick={() => { setEditing(null); setForm(emptyForm); setOpen(true); }} sx={{ position: 'fixed', bottom: 24, right: 24 }}>
        <AddIcon />
      </Fab>

      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="md">
        <DialogTitle>{editing ? 'Update Project' : 'Create Project'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2, mt: 1 }}>
            <TextField label="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} fullWidth required />
            <TextField label="Type" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} fullWidth required />
            <TextField label="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} fullWidth required multiline minRows={2} />
            <TextField label="Start Date" type="date" value={form.startDate} onChange={(e) => setForm({ ...form, startDate: e.target.value })} fullWidth InputLabelProps={{ shrink: true }} required />
            <TextField label="End Date" type="date" value={form.endDate} onChange={(e) => setForm({ ...form, endDate: e.target.value })} fullWidth InputLabelProps={{ shrink: true }} required />
            <TextField label="Quota" type="number" value={form.quota} onChange={(e) => setForm({ ...form, quota: Number(e.target.value) })} fullWidth required />
            <TextField label="Address" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} fullWidth required />
            <TextField label="Longitude" type="number" value={form.longitude} onChange={(e) => setForm({ ...form, longitude: Number(e.target.value) })} fullWidth required />
            <TextField label="Latitude" type="number" value={form.latitude} onChange={(e) => setForm({ ...form, latitude: Number(e.target.value) })} fullWidth required />
          </Box>
          {error && <Typography color="error" sx={{ mt: 2 }}>{error}</Typography>}
        </DialogContent>
        <DialogActions>
          <Button color="secondary" variant="outlined" onClick={() => setOpen(false)}>Close</Button>
          <Button onClick={handleSave}>{editing ? 'Update' : 'Create'}</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}


