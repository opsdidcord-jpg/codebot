const axios = require('axios');

const GUILD_ID = '1478847876036563196';
const WEBHOOK_URL = process.env.WEBHOOK_URL;

module.exports = (client) => {
  client.on('guildMemberAdd', async (member) => {
    // Vérifie que c'est bien le bon serveur
    if (member.guild.id !== GUILD_ID) return;

    const user = member.user;

    // Date de rejoint formatée en français
    const joinDate = new Date().toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    // Avatar de l'utilisateur (taille 256)
    const avatarURL = user.displayAvatarURL({ format: 'png', size: 256 });

    // Construction du payload webhook
    const payload = {
      content: `<@${user.id}>`,
      embeds: [
        {
          title: 'En voiture Loulou ⭐🌟',
          description: `Bienvenue sur le serveur <@${user.id}> !`,
          color: 0xffd700, // Or
          thumbnail: {
            url: avatarURL,
          },
          fields: [
            {
              name: '📅 Date d\'arrivée',
              value: joinDate,
              inline: false,
            },
          ],
          footer: {
            text: 'Arrivées - Vivi & Fifi',
          },
          timestamp: new Date().toISOString(),
        },
      ],
    };

    try {
      await axios.post(WEBHOOK_URL, payload);
      console.log(`✅ Message de bienvenue envoyé pour ${user.tag}`);
    } catch (error) {
      console.error(`❌ Erreur lors de l'envoi du webhook :`, error.response?.data || error.message);
    }
  });
};