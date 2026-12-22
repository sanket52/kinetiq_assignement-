import { Activity, Bone, Dumbbell, HeartPulse, MoveUpRight, Stethoscope } from 'lucide-react';

export const photo = (id, w=1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=82`;
export const images = {
  hero: photo('photo-1571019613454-1cb2f99b2d8b', 1500), intro: photo('photo-1538805060514-97d9cc17730c'),
  studio: photo('photo-1518611012118-696072aa579a'), team: photo('photo-1559757175-0eb30cd8c063'),
  clinic: photo('photo-1576091160399-112ba8d25d1d'), exercise: photo('photo-1517836357463-d25dfeac3438'),
  room: photo('photo-1581056771107-24ca5f033842'), athlete: photo('photo-1534438327276-14e5300c3a48'),
};
export const services = [
  { title:'Orthopedic physiotherapy', desc:'Thoughtful, progressive care for joint, muscle and bone conditions.', icon:Bone, tag:'01' },
  { title:'Sports rehabilitation', desc:'A confident return to the activities and sport you love.', icon:Dumbbell, tag:'02' },
  { title:'Neurological rehabilitation', desc:'Individual support for balance, coordination and everyday movement.', icon:Activity, tag:'03' },
  { title:'Post-surgical recovery', desc:'A guided plan to rebuild strength, mobility and confidence.', icon:HeartPulse, tag:'04' },
  { title:'Back & neck care', desc:'Practical treatment and movement strategies for lasting relief.', icon:Stethoscope, tag:'05' },
  { title:'Posture & mobility', desc:'Move with more ease through better mobility and body awareness.', icon:MoveUpRight, tag:'06' },
];
export const approach = [['01','Listen & assess','We start with your story, goals and a careful movement assessment.'],['02','Make a plan','Together, we shape a clear plan around your life and priorities.'],['03','Move with guidance','Hands-on care and purposeful exercises build progress session by session.'],['04','Keep you moving','We track milestones and equip you with tools for the road ahead.']];
