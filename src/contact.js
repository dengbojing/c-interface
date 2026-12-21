export const contact = {
  // Set this to the public company inbox; keep personal addresses out of the site.
  email: 'interface@coci.uk',
  address: {
    'zh-CN': '重庆市高新区金凤镇凤德路10号房第四层404-19室',
    'zh-TW': '重慶市高新區金鳳鎮鳳德路10號房第四層404-19室',
    en: 'Room 404-19, 4th Floor, 10 Fengde Road, Jinfeng Town, Chongqing High-Tech Zone, China',
  },
};

// Park area only: this center is not a building or suite marker.
const park = { latitude: 29.54033, longitude: 106.311 };
const box = [park.longitude - 0.007, park.latitude - 0.004, park.longitude + 0.007, park.latitude + 0.004];
const query = new URLSearchParams({ bbox: box.map((value) => value.toFixed(6)).join(','), layer: 'mapnik' });
export const mapEmbedUrl = 'https://www.openstreetmap.org/export/embed.html?' + query;
export const mapUrl = 'https://www.openstreetmap.org/#map=16/' + park.latitude + '/' + park.longitude;
