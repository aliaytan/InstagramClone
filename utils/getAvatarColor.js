export default function getAvatarColor(name) {
  const hexCode = name
    .split('')
    .reduce((acc, char) => (acc * char.charCodeAt(0)) % 0xffffff, 1)
    .toString(16);
  return `#${'00000'.substring(0, 6 - hexCode.length)}${hexCode}`;
}