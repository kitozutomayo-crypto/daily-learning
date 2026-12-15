import { Check } from 'lucide-react'

export default function WordCard({ word, done, onDone, disabled, readOnly }) {
  return (
    <article className={'word-card' + (done ? ' completed' : '')}>
      <div className="word-head">
        <span className="tag">{word.category}</span>
        {done && (
          <span className="learned">
            <Check size={16} /> 学習済み
          </span>
        )}
      </div>
      <h3>
        {word.word}
        <span>{word.reading !== word.word && word.reading}</span>
      </h3>
      {word.english && (
        <div className="english" lang="en">
          {word.english}
        </div>
      )}
      <p className="meaning">{word.meaning}</p>
      <div className="word-details">
        {word.phrases && (
          <div>
            <b>よく使う表現</b>
            <p>{word.phrases.join(' · ')}</p>
          </div>
        )}
        {word.synonyms && (
          <div>
            <b>類義語・使い分け</b>
            <p>{word.synonyms}</p>
          </div>
        )}
        <div>
          <b>例文</b>
          <p className="jp-example">{word.example}</p>
        </div>
        {word.note && (
          <div>
            <b>ニュアンス</b>
            <p>{word.note}</p>
          </div>
        )}
      </div>
      {!readOnly && (
        <button className={'finish-btn' + (done ? ' done' : '')} onClick={onDone} disabled={disabled}>
          {done ? (
            '学習済みを取り消す'
          ) : (
            <>
              <Check size={18} /> 学習済みにする
            </>
          )}
        </button>
      )}
    </article>
  )
}
