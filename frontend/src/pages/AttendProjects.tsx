import { useEffect, useState } from 'react';
import api from '../services/api';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import CardMedia from '@mui/material/CardMedia';
import Skeleton from '@mui/material/Skeleton';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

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

export default function AttendProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [selected, setSelected] = useState<Project | null>(null);
  useEffect(() => {
    (async () => {
      try {
        const { data } = await api.get('/api/projects');
        setProjects(data);
      } catch {}
    })();
  }, []);
  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={2}>
        {projects.map((p) => (
          <Grid key={p.id} item xs={12} sm={6} md={4}>
            <Card>
              <CardMedia
                component="img"
                height="160"
                image={`https://picsum.photos/seed/${encodeURIComponent(p.title)}/800/400`}
                alt={p.title}
                onError={(e: any) => { e.currentTarget.src = 'https://picsum.photos/800/400?blur=2'; }}
              />
              <CardContent>
                <Typography variant="h6">{p.title}</Typography>
                <Typography variant="body2" color="text.secondary">{p.description}</Typography>
              </CardContent>
              <CardActions>
                <Button size="small" onClick={() => setSelected(p)}>LEARN MORE</Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Dialog open={!!selected} onClose={() => setSelected(null)} fullWidth maxWidth="sm">
        <DialogTitle>{selected?.title}</DialogTitle>
        <DialogContent dividers>
          <Typography variant="subtitle2" gutterBottom>Type: {selected?.type}</Typography>
          <Typography variant="body1" gutterBottom>{selected?.description}</Typography>
          <Typography variant="body2" color="text.secondary">
            Start: {selected ? new Date(selected.startDate).toLocaleString() : ''}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            End: {selected ? new Date(selected.endDate).toLocaleString() : ''}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>Quota: {selected?.quota}</Typography>
          <Typography variant="body2">Address: {selected?.address}</Typography>
          <Typography variant="body2">Coords: {selected?.latitude}, {selected?.longitude}</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSelected(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}


