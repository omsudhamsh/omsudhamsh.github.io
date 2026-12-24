export default function Plane() {
  return (
    <svg className="plane" viewBox="0 0 240 180" fill="none" aria-hidden>
      <defs>
        <linearGradient id="fold1" x1="0" y1=".5" x2=".92" y2=".1">
          <stop stopColor="#aaa" />
          <stop offset=".5" stopColor="#fff" />
          <stop offset="1" stopColor="#888" />
        </linearGradient>
        <linearGradient id="fold2" x1=".1" y1="1" x2=".9" y2=".2">
          <stop stopColor="#656565" />
          <stop offset=".62" stopColor="#ededed" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <radialGradient id="aura">
          <stop stopColor="#fff" stopOpacity=".08" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="150" cy="85" r="108" fill="url(#aura)" />
      <path
        d="M-20 127C17 178 99 153 84 127C71 105 34 145 77 148C95 149 105 134 118 119"
        stroke="#aaa"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeDasharray="4 5"
      />
      <g className="fly" strokeLinejoin="round">
        <path d="M79 68L204 30L118 88Z" fill="url(#fold1)" stroke="white" strokeWidth=".7" />
        <path d="M117 88L204 30L126 119Z" fill="#555" />
        <path d="M126 119L132 95L204 30Z" fill="#bbb" />
        <path d="M126 119L132 94L148 104Z" fill="#888" />
        <path d="M132 95L204 30L169 122Z" fill="url(#fold2)" stroke="white" strokeWidth=".7" />
      </g>
      {[
        [64, 39, 1],
        [211, 112, 0.84],
        [108, 28, 0.4],
        [177, 147, 0.42],
        [34, 102, 0.42],
        [217, 75, 0.29],
        [54, 81, 0.24],
        [153, 19, 0.2],
      ].map(([x, y, s]) => (
        <path
          key={x}
          fill="#eee"
          transform={'translate(' + x + ' ' + y + ')scale(' + s + ')'}
          d="M0 -9Q1 0 7 0Q0 1 0 9Q-1 0 -7 0Q0 -1 0 -9"
        />
      ))}
    </svg>
  )
}
