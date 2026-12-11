import express from 'express';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';

const app = express();
const PORT = Number(process.env.PORT || 8000);
const DATA_DIR = process.env.DATA_DIR || '/data';
const FILE = path.join(DATA_DIR, 'appointments.json');

const TREATMENTS = ['زیبایی دندان', 'ایمپلنتولوژی', 'ارتودنسی', 'پیشگیری', 'مشاوره عمومی'];
const TIMES = ['09:00', '10:30', '12:00', '14:00', '15:30', '17:00', '18:30'];

app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));

/* ---------- storage ---------- */
async function readAll() {
  try {
    const raw = await fs.readFile(FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeAll(list) {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(list, null, 2), 'utf8');
}

let queue = Promise.resolve();
function serial(task) {
  const run = queue.then(task, task);
  queue = run.catch(() => {});
  return run;
}

/* ---------- helpers ---------- */
const todayIso = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

function validate(body) {
  const errors = {};
  const name = typeof body?.name === 'string' ? body.name.trim() : '';
  const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
  const treatment = typeof body?.treatment === 'string' ? body.treatment.trim() : '';
  const date = typeof body?.date === 'string' ? body.date.trim() : '';
  const time = typeof body?.time === 'string' ? body.time.trim() : '';

  if (name.length < 3 || name.length > 80) errors.name = 'invalid';
  if (!/^09\d{9}$/.test(phone)) errors.phone = 'invalid';
  if (!TREATMENTS.includes(treatment)) errors.treatment = 'invalid';
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(Date.parse(date))) errors.date = 'invalid';
  else if (date < todayIso()) errors.date = 'past';
  if (!TIMES.includes(time)) errors.time = 'invalid';

  return { errors, value: { name, phone, treatment, date, time } };
}

/* ---------- routes ---------- */
app.get('/api/health', (req, res) => {
  res.json({ ok: true });
});

app.post('/api/appointments', async (req, res) => {
  const { errors, value } = validate(req.body);
  if (Object.keys(errors).length) {
    return res.status(400).json({
      ok: false,
      message: 'اطلاعات وارد شده کامل یا معتبر نیست. لطفاً فرم را بازبینی کنید.',
      errors,
    });
  }

  try {
    const saved = await serial(async () => {
      const all = await readAll();
      const duplicate = all.find(
        (a) => a.phone === value.phone && a.date === value.date && a.time === value.time
      );
      if (duplicate) return null;

      const entry = {
        id: randomUUID(),
        code: `YM-${String(Math.floor(1000 + Math.random() * 9000))}`,
        ...value,
        createdAt: new Date().toISOString(),
      };
      all.push(entry);
      await writeAll(all);
      return entry;
    });

    if (!saved) {
      return res.status(409).json({
        ok: false,
        message: 'برای این شماره در تاریخ و ساعت انتخابی قبلاً درخواستی ثبت شده است.',
      });
    }

    return res.status(201).json({
      ok: true,
      id: saved.id,
      code: saved.code,
      message: 'درخواست شما ثبت شد.',
    });
  } catch (err) {
    console.error('appointment save failed', err);
    return res.status(500).json({
      ok: false,
      message: 'ثبت درخواست با خطا مواجه شد. لطفاً دوباره تلاش کنید.',
    });
  }
});

app.use('/api', (req, res) => res.status(404).json({ ok: false, message: 'Not found' }));

app.use((err, req, res, next) => {
  if (err) {
    return res.status(400).json({ ok: false, message: 'درخواست نامعتبر است.' });
  }
  return next();
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`YU.MED booking API listening on ${PORT}`);
});
