// src/components/LatestMatch/index.js
import './index.css'

const LatestMatch = props => {
  const {latestMatchDetails} = props
  const {
    umpires,
    result,
    manOfTheMatch,
    date,
    venue,
    competingTeam,
    competingTeamLogo,
    firstInnings,
    secondInnings,
    matchStatus,
  } = latestMatchDetails

  return (
    <div className="latest-match">
      <div className="match-main-details">
        <p className="team-name">{competingTeam}</p>
        <p className="match-date">{date}</p>
        <p className="match-venue">{venue}</p>
        <p className="match-result">{result}</p>
      </div>
      <img
        src={competingTeamLogo}
        alt={`latest match ${competingTeam}`}
        className="latest-match-logo"
      />
      <div className="match-additional-details">
        //<p>{`First Innings: ${firstInnings}`}</p>// //
        <p>{`Second Innings: ${secondInnings}`}</p>// //
        <p>{`Man of the Match: ${manOfTheMatch}`}</p> //
        <p>{firstInnings}</p>
        <p>{secondInnings}</p>
        <p>{manOfTheMatch}</p>
        <p>{`Umpires: ${umpires}`}</p>
      </div>
    </div>
  )
}

export default LatestMatch
