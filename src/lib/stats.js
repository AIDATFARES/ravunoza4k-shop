import { facts } from '@/config/site';

const plus = (n) => `${n.toLocaleString('en-US')}+`;

/** Headline service stats — only confirmed facts from config/site.js; a stat is hidden while its value is null. */
export function serviceStats() {
  return [
    facts.maxQuality && { value: '4K & FHD', label: 'Ultra HD and Full HD streams' },
    facts.channelCount && { value: plus(facts.channelCount), label: 'Live channels' },
    facts.vodCount && { value: plus(facts.vodCount), label: 'VOD films & series' },
    facts.serverUptime && { value: facts.serverUptime, label: 'Server uptime' },
  ].filter(Boolean);
}
