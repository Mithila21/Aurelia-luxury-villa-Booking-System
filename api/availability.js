import ical from 'node-ical';

export default async function handler(req, res) {
  const rawUrl = process.env.BOOKING_ICAL_URL;
  if (!rawUrl) {
    return res.status(200).json([]);
  }

  // Normalize webcal:// links to https://
  const url = rawUrl.replace(/^webcal:\/\//i, 'https://');

  try {
    const events = await ical.async.fromURL(url);
    const bookedRanges = [];

    for (const event of Object.values(events)) {
      if (event.type === 'VEVENT' && event.start && event.end) {
        bookedRanges.push({
          from: event.start.toISOString().split('T')[0],
          to: event.end.toISOString().split('T')[0],
          source: 'booking.com',
        });
      }
    }

    // Cache for 5 minutes to avoid rate limits
    res.setHeader('Cache-Control', 's-maxage=300, stale-while-revalidate');
    return res.status(200).json(bookedRanges);
  } catch (err) {
    console.error('iCal fetch error:', err);
    return res.status(500).json({ error: 'Could not load external calendar' });
  }
}