import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import axios from 'axios'
import multer from 'multer'
import FormData from 'form-data'

const app = express()
app.use(cors({ origin: true, credentials: true }))
app.use(express.json())
app.use(morgan('dev'))

const upload = multer({ storage: multer.memoryStorage() })
const PY_BASE = process.env.PY_BASE || 'http://127.0.0.1:8000'

app.get('/api/health', (_, res)=>res.json({ok:true}))

app.post('/api/train', async (_, res) => {
  try { const { data } = await axios.post(`${PY_BASE}/train`); res.json(data) }
  catch (e) { const body=e?.response?.data||e.message; console.error('[PY /train]', body); res.status(500).json({error:'ML train failed', detail:body}) }
})

app.post('/api/train-csv', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).send('file is required')
    const fd = new FormData()
    fd.append('file', req.file.buffer, { filename: req.file.originalname, contentType: req.file.mimetype })
    const { data } = await axios.post(`${PY_BASE}/train_csv`, fd, { headers: fd.getHeaders() })
    res.json(data)
  } catch (e) {
    const body = e?.response?.data || e.message
    console.error('[PY /train_csv]', body)
    res.status(500).json({ error:'ML train-csv failed', detail: body })
  }
})

app.post('/api/predict', async (req, res) => {
  try {
    const { text } = req.body || {}
    if (!text || text.trim().length < 5) return res.status(400).send('text is required')
    const { data } = await axios.post(`${PY_BASE}/predict`, { text })
    res.json(data)
  } catch (e) {
    const body = e?.response?.data || e.message
    console.error('[PY /predict]', body)
    res.status(500).json({ error:'ML predict failed', detail: body })
  }
})

const PORT = process.env.PORT || 4000
app.listen(PORT, () => console.log(`Gateway listening on :${PORT}`))
