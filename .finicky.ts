import type { FinickyConfig } from '/Applications/Finicky.app/Contents/Resources/finicky.d.ts'

export default {
	defaultBrowser: 'Dia',
	rewrite: [
		// Tiktok proxy
		{
			// Redirect Tiktok video links to use Proxitok public proxies
			match: (url) =>
				(url.host.endsWith('tiktok.com') && url.pathname.startsWith('/@')) ||
				url.host.endsWith('vm.tiktok.com'),
			url: (url) => {
				// See more https://github.com/pablouser1/ProxiTok/wiki/Public-instances
				const selectRandomTikTokProxy = () => {
					const TIKTOK_PROXIES = [
						'proxitok.pabloferreiro.es', // Official
						'tok.habedieeh.re',
						'proxitok.esmailelbob.xyz',
						'proxitok.privacydev.net',
						'tok.artemislena.eu',
						'tok.adminforge.de',
						'tt.vern.cc',
						'cringe.whatever.social',
						'proxitok.lunar.icu',
						'proxitok.privacy.com.de',
						'cringe.seitan-ayoub.lol',
						'cringe.datura.network',
						'tt.opnxng.com',
						'tiktok.wpme.pl',
						'proxitok.r4fo.com',
						'proxitok.belloworld.it',
					]
					return TIKTOK_PROXIES[
						Math.floor(Math.random() * TIKTOK_PROXIES.length)
					]
				}
				// return {
				// 	protocol: 'https',
				// 	host: selectRandomTikTokProxy(),
				// 	// Prepend pathname with /@placeholder/video to match ProkiTok urls
				// 	pathname: url.pathname.startsWith('/@')
				// 		? url.pathname
				// 		: `/@placeholder/video${url.pathname}`,
				// }
				console.log(url.toString())
				url.host = selectRandomTikTokProxy()
				url.pathname = url.pathname.startsWith('/@')
					? url.pathname
					: `/@placeholder/video${url.pathname}`
				console.log(url.toString())
				return url
			},
		},
		// Remove common tracking parameters from URLs
		{
			match: (_) => true,
			url: (url) => {
				const lower = (s) => String(s || '').toLowerCase()
				const removeExact = new Set([
					'fbclid',
					'gclid',
					'dclid',
					'gbraid',
					'wbraid',
					'msclkid',
					'ttclid',
					'twclid',
					'li_fat_id',
					'mkt_tok',
					'mc_cid',
					'mc_eid',
					'igsh',
					'si',
					'feature',
					'ref',
					'ref_src',
					'spm',
				])
				const removePrefixes = ['utm_', 'uta_', 'ga_', 'pk_', 'vero_']
				const removeByValue = new Set([
					'share',
					'social',
					'social_media',
					'social_network',
				])
				const keys = [...url.searchParams.keys()]
				for (const key of keys) {
					const k = lower(key),
						v = lower(url.searchParams.get(key))
					const isExact = removeExact.has(k)
					const isPrefix = removePrefixes.some((p) => k.startsWith(p))
					const isValueNoise =
						(k === 'source' || k === 'src' || k === 'medium') &&
						removeByValue.has(v)
					if (isExact || isPrefix || isValueNoise) {
						url.searchParams.delete(key)
					}
				}
				return url
			},
		},
		{
			// Redirect all x.com urls to use xcancel.com
			match: finicky.matchHostnames('x.com'),
			url: (url) => {
				url.host = 'xcancel.com'
				return url
			},
		},
	],
	handlers: [
		{
			match: finicky.matchHostnames('open.spotify.com'),
			browser: 'Spotify',
		},
		{
			match: 'http://82.65.231.105:63188/*.mkv*',
			browser: (url) => {
				return {
					name: 'VLC',
					args: [
						url.toString(),
						':sub-track=0',
						'--fullscreen',
						'--play-and-exit',
					],
				}
			},
		},
	],
} satisfies FinickyConfig
