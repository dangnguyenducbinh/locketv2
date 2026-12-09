
/**
 * LocketV2 - Caption Library
 * Author: ducbinh
 * Decorative caption definitions
 */

const captions = [
  {
    id: 'news_live',
    text: 'TIN NÓNG',
    icon: '📰',
    colors: ['#FF3535', '#E50008'],
    reactions: ['🔥', '📰', '👀', '⚡']
  },
  {
    id: 'aura_farming',
    text: 'Canh tác hào quang',
    icon: '✨',
    colors: ['#80551A', '#C99A36'],
    reactions: ['✨', '🔥', '😎', '💯']
  },
  {
    id: 'ba_khi',
    text: 'Bá khí ngút trời',
    icon: '🐉',
    colors: ['#801523', '#C52F40'],
    reactions: ['🔥', '🐉', '😎', '👑']
  },
  {
    id: 'niche',
    text: 'Khá niche đấy',
    icon: '🪩',
    colors: ['#6336A0', '#9362C9'],
    reactions: ['💅', '🪩', '💜', '✨']
  },
  {
    id: 'never_lose',
    text: 'Chưa bao giờ thua',
    icon: '👑',
    colors: ['#171717', '#494949'],
    reactions: ['👑', '😏', '🏆', '🔥']
  },
  {
    id: 'troi_mua',
    text: 'Hồi chiều trời mưa...',
    icon: '🌧️',
    colors: ['#344C68', '#6787A4'],
    reactions: ['🥹', '🌧️', '😭', '🫂']
  },
  {
    id: 'healing',
    text: 'Dự án chữa lành',
    icon: '🍵',
    colors: ['#387553', '#76A96D'],
    effect: 'snow',
    reactions: ['🍵', '🌿', '🤍', '🫶']
  },
  {
    id: 'retro_2026',
    text: '2026 mà ngỡ 2016',
    icon: '📸',
    colors: ['#B34D79', '#7255A5'],
    effect: 'snow',
    reactions: ['📸', '💗', '🥹', '✨']
  },
  {
    id: 'quote',
    text: 'Một chút suy tư',
    icon: '❝',
    colors: ['#F5F5F5', '#D6D6D6'],
    textColor: '#171717',
    reactions: ['🤍', '💭', '🫶', '✨']
  }
];

function getCaptions() {
  return JSON.parse(JSON.stringify(captions));
}

function getCaptionById(id) {
  return getCaptions().find(c => c.id === id) || null;
}

export { getCaptions, getCaptionById };
