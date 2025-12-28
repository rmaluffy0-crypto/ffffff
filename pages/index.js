import { useEffect, useState } from "react";

const DISCORD_ID = "348679714677850114";

export default function Home() {
  const [d, setD] = useState(null);

  useEffect(() => {
    fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`)
      .then(r => r.json())
      .then(j => setD(j.data));
  }, []);

  if (!d) return null;

  const u = d.discord_user;
  const activity = d.activities?.find(a => a.type === 0);

  return (
    <div className="bg">
      <div className="card">
        <div className="header">
          <img
            className="avatar"
            src={`https://cdn.discordapp.com/avatars/${u.id}/${u.avatar}.png?size=256`}
          />
          <span className={`status ${d.discord_status}`} />
        </div>

        <h1>&lt; {u.username} &gt;</h1>
        <a className="link" href="#">https://slad.xyz</a>

        <p className="bio">
          All animals are equal but some animals are more equal than others
        </p>

        <div className="location">📍 Morocco</div>

        {activity && (
          <div className="playing">
            <strong>CURRENTLY PLAYING</strong>
            <p>{activity.name}</p>
            <span>{activity.details || "Idling"}</span>
          </div>
        )}

        <div className="icons">
          <i className="fab fa-discord"></i>
          <i className="fab fa-twitch"></i>
          <i className="fab fa-tiktok"></i>
          <i className="fab fa-instagram"></i>
          <i className="fab fa-x-twitter"></i>
          <i className="fab fa-spotify"></i>
        </div>
      </div>
    </div>
  );
}
