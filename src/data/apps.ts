import musicIcon from '~/assets/images/puremusic-app-icon.png';
import flyyIcon from '~/assets/images/flyy-app-icon.png';
import seeIcon from '~/assets/images/see-app-icon.png';

export const music = {
  key: 'item1',
  icon: musicIcon,
  href: 'https://music.caij.xyz/',
  category: 'music',
  platforms: ['Android', 'iOS', 'HarmonyOS', 'macOS', 'Windows', 'Linux'],
};
export const flyy = {
  key: 'item4',
  icon: flyyIcon,
  href: 'https://flyy.caij.xyz/',
  category: 'social',
  platforms: ['Android'],
};
export const see = {
  key: 'item3',
  icon: seeIcon,
  href: 'https://see.caij.xyz/',
  category: 'social',
  platforms: ['Android'],
};

export const apps = [music, flyy, see];
export const platforms = new Set(apps.flatMap((app) => app.platforms));
