import { StatusBar } from 'expo-status-bar';
import { createElement, useMemo, useState } from 'react';
import {
  Alert,
  Linking,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type Movie = {
  id: number;
  title: string;
  year: string;
  rating: number;
  genre: string;
  franchise?: string;
  duration: string;
  trailerId?: string;
  accent: string;
  accentTwo: string;
  description: string;
};

const movies: Movie[] = [
  {
    id: 1,
    title: 'Duna: Part Two',
    year: '2024',
    rating: 8.7,
    genre: 'Sci-Fi',
    duration: '2h 46m',
    accent: '#C76D42',
    accentTwo: '#6D2E27',
    description: 'Paul Atreides joins the Fremen and begins a journey of love, revenge and destiny on the most dangerous planet in the universe.',
  },
  {
    id: 2,
    title: 'The Batman',
    year: '2022',
    rating: 8.1,
    genre: 'Action',
    duration: '2h 56m',
    accent: '#D4AF37',
    accentTwo: '#4A4A42',
    description: 'A masked vigilante follows a trail of cryptic clues into Gotham City’s criminal underworld.',
  },
  {
    id: 3,
    title: 'Interstellar',
    year: '2014',
    rating: 8.7,
    genre: 'Sci-Fi',
    duration: '2h 49m',
    accent: '#486A83',
    accentTwo: '#141B29',
    description: 'Explorers travel through a wormhole in space in an attempt to ensure humanity’s survival.',
  },
  {
    id: 4,
    title: 'Blade Runner',
    year: '2017',
    rating: 8.0,
    genre: 'Sci-Fi',
    duration: '2h 44m',
    accent: '#A65A74',
    accentTwo: '#303347',
    description: 'A young blade runner uncovers a secret that could plunge what remains of society into chaos.',
  },
  {
    id: 5,
    title: 'Everything Everywhere',
    year: '2022',
    rating: 7.8,
    genre: 'Comedy',
    duration: '2h 20m',
    accent: '#D69A55',
    accentTwo: '#4D3A57',
    description: 'A weary immigrant is swept into an adventure where only she can save the multiverse.',
  },
  {
    id: 6,
    title: 'The Grand Budapest',
    year: '2014',
    rating: 8.1,
    genre: 'Comedy',
    duration: '1h 40m',
    accent: '#D78F83',
    accentTwo: '#7A4D48',
    description: 'A devoted concierge and a young lobby boy become entangled in a priceless painting and a family fortune.',
  },
  {
    id: 7,
    title: 'Iron Man',
    year: '2008',
    rating: 7.9,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '2h 06m',
    trailerId: '8ugaeA-nMTc',
    accent: '#E8B84A',
    accentTwo: '#512D2C',
    description: 'After a life-changing capture, inventor Tony Stark builds an armored suit and chooses a new purpose.',
  },
  {
    id: 8,
    title: 'The Avengers',
    year: '2012',
    rating: 8.0,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '2h 23m',
    trailerId: 'eOrNdBpGMv8',
    accent: '#55A6A3',
    accentTwo: '#173143',
    description: 'Earth’s mightiest heroes team up when a powerful threat puts the planet at risk.',
  },
  {
    id: 9,
    title: 'Guardians of the Galaxy',
    year: '2014',
    rating: 8.0,
    genre: 'Sci-Fi',
    franchise: 'Marvel',
    duration: '2h 01m',
    trailerId: 'd96cjJhvlMA',
    accent: '#E4B449',
    accentTwo: '#3D2857',
    description: 'A group of unlikely companions joins forces to protect a mysterious cosmic artifact.',
  },
  {
    id: 10,
    title: 'Captain America: The Winter Soldier',
    year: '2014',
    rating: 7.8,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '2h 16m',
    trailerId: '7SlILk2WMTI',
    accent: '#7BA7C9',
    accentTwo: '#25364C',
    description: 'Steve Rogers faces a dangerous conspiracy while adjusting to life in the modern world.',
  },
  {
    id: 11,
    title: 'Black Panther',
    year: '2018',
    rating: 7.3,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '2h 14m',
    trailerId: 'xjDjIWPwcPU',
    accent: '#8D68C4',
    accentTwo: '#211B39',
    description: 'A new king returns home to protect his nation and decide what role it will play in the world.',
  },
  {
    id: 12,
    title: 'Avengers: Infinity War',
    year: '2018',
    rating: 8.4,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '2h 29m',
    trailerId: '6ZfuNTqbHE8',
    accent: '#9C6BC3',
    accentTwo: '#342442',
    description: 'The Avengers and their allies face a powerful opponent seeking to reshape the universe.',
  },
  {
    id: 13,
    title: 'Avengers: Endgame',
    year: '2019',
    rating: 8.4,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '3h 01m',
    trailerId: 'TcMBFSGVi1c',
    accent: '#D7A76B',
    accentTwo: '#34313A',
    description: 'The remaining heroes come together for one final effort to restore what was lost.',
  },
  {
    id: 14,
    title: 'Spider-Man: No Way Home',
    year: '2021',
    rating: 8.2,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '2h 28m',
    trailerId: 'JfVOs4VSpmA',
    accent: '#D86459',
    accentTwo: '#253E5A',
    description: 'Peter Parker asks for help after his identity becomes public, with unexpected consequences.',
  },
  {
    id: 15,
    title: 'Doctor Strange in the Multiverse of Madness',
    year: '2022',
    rating: 6.9,
    genre: 'Sci-Fi',
    franchise: 'Marvel',
    duration: '2h 06m',
    trailerId: 'aWzlQ2N6qqg',
    accent: '#73A6B0',
    accentTwo: '#262949',
    description: 'Doctor Strange travels across realities to protect a young hero with extraordinary powers.',
  },
  {
    id: 16,
    title: 'Thor: Ragnarok',
    year: '2017',
    rating: 7.9,
    genre: 'Action',
    franchise: 'Marvel',
    duration: '2h 10m',
    trailerId: 'ue80QwXMRHg',
    accent: '#E1794F',
    accentTwo: '#322A50',
    description: 'Thor races to save his home while facing a formidable new rival far from Asgard.',
  },
];

const genres = ['All', 'Marvel', 'Sci-Fi', 'Action', 'Comedy'];
const genreLabels: Record<string, string> = {
  All: 'Todos',
  Marvel: 'Marvel',
  'Sci-Fi': 'Ficção científica',
  Action: 'Ação',
  Comedy: 'Comédia',
};

function TrailerPlayer({ movie }: { movie: Movie }) {
  if (Platform.OS !== 'web' || !movie.trailerId) return null;

  return createElement('iframe', {
    src: `https://www.youtube-nocookie.com/embed/${movie.trailerId}?autoplay=1&rel=0`,
    title: `Trailer oficial de ${movie.title}`,
    allow: 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture',
    allowFullScreen: true,
    referrerPolicy: 'strict-origin-when-cross-origin',
    style: {
      width: '100%',
      height: 250,
      border: 0,
      backgroundColor: '#000000',
    },
  });
}

type MovieRailProps = {
  title: string;
  movies: Movie[];
  favorites: number[];
  onFavorite: (id: number) => void;
  onSelect: (movie: Movie) => void;
};

function MovieRail({ title, movies, favorites, onFavorite, onSelect }: MovieRailProps) {
  if (movies.length === 0) return null;

  return (
    <View style={styles.rail}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <Text style={styles.movieCount}>{movies.length} títulos</Text>
      </View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.railContent}
      >
        {movies.map((movie) => (
          <View key={movie.id} style={styles.card}>
            <View style={styles.posterWrap}>
              <Pressable
                style={styles.posterPressArea}
                onPress={() => onSelect(movie)}
                accessibilityRole="button"
                accessibilityLabel={`Ver detalhes de ${movie.title}`}
              >
                <View style={[styles.poster, { backgroundColor: movie.accentTwo }]}>
                  <View style={[styles.posterOrb, { backgroundColor: movie.accent }]} />
                  <View style={[styles.posterSmallOrb, { borderColor: movie.accent }]} />
                  <Text style={styles.posterFranchise}>
                    {movie.franchise ? 'UNIVERSO MARVEL' : genreLabels[movie.genre].toUpperCase()}
                  </Text>
                  <Text numberOfLines={3} style={styles.posterTitle}>{movie.title}</Text>
                </View>
              </Pressable>
              <View style={styles.ratingBadge}>
                <Text style={styles.ratingStar}>★</Text>
                <Text style={styles.ratingText}>{movie.rating}</Text>
              </View>
              <Pressable
                style={styles.favoriteButton}
                onPress={() => onFavorite(movie.id)}
                accessibilityRole="button"
                accessibilityState={{ selected: favorites.includes(movie.id) }}
                accessibilityLabel={
                  favorites.includes(movie.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
                }
              >
                <Text style={styles.favoriteText}>
                  {favorites.includes(movie.id) ? '♥' : '♡'}
                </Text>
              </Pressable>
            </View>
            <Pressable onPress={() => onSelect(movie)} accessibilityRole="button">
              <Text numberOfLines={1} style={styles.movieTitle}>{movie.title}</Text>
              <Text style={styles.movieMeta}>
                {movie.year} · {movie.franchise ?? genreLabels[movie.genre]}
              </Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

export default function App() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');
  const [selected, setSelected] = useState<Movie | null>(null);
  const [trailerVisible, setTrailerVisible] = useState(false);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [watchlist, setWatchlist] = useState<number[]>([]);
  const featuredMovie = movies.find((movie) => movie.title === 'Avengers: Endgame');

  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return movies.filter((movie) => {
      const matchesGenre =
        genre === 'All' || movie.genre === genre || movie.franchise === genre;
      const matchesQuery =
        !normalizedQuery ||
        movie.title.toLowerCase().includes(normalizedQuery) ||
        movie.genre.toLowerCase().includes(normalizedQuery) ||
        movie.franchise?.toLowerCase().includes(normalizedQuery);
      return matchesGenre && matchesQuery;
    });
  }, [genre, query]);

  const toggleFavorite = (id: number) => {
    setFavorites((current) =>
      current.includes(id) ? current.filter((favoriteId) => favoriteId !== id) : [...current, id],
    );
  };

  const toggleWatchlist = (id: number) => {
    setWatchlist((current) =>
      current.includes(id) ? current.filter((itemId) => itemId !== id) : [...current, id],
    );
  };

  const openTrailer = async (movie: Movie) => {
    if (!movie.trailerId) {
      Alert.alert('Trailer indisponível', 'Não há um trailer oficial cadastrado para este filme.');
      return;
    }

    if (Platform.OS === 'web') {
      setSelected(movie);
      setTrailerVisible(true);
      return;
    }

    try {
      await Linking.openURL(`https://www.youtube.com/watch?v=${movie.trailerId}`);
    } catch {
      Alert.alert('Não foi possível abrir o trailer', 'Verifique sua conexão e tente novamente.');
    }
  };

  const selectMovie = (movie: Movie) => {
    setTrailerVisible(false);
    setSelected(movie);
  };

  const showFeatured = genre === 'All' && query.trim().length === 0;
  const marvelMovies = filteredMovies.filter((movie) => movie.franchise === 'Marvel');
  const otherMovies = filteredMovies.filter((movie) => movie.franchise !== 'Marvel');

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="light" />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>SEU CINEMA EM CASA</Text>
            <Text style={styles.title}>
              MOVIE<Text style={styles.titleAccent}> NIGHT</Text>
            </Text>
          </View>
          <View style={styles.profileButton} accessibilityLabel="Profile for JD">
            <Text style={styles.profileText}>JD</Text>
          </View>
        </View>

        {showFeatured && featuredMovie && (
          <View style={[styles.hero, { backgroundColor: featuredMovie.accentTwo }]}>
            <View style={[styles.heroOrb, { backgroundColor: featuredMovie.accent }]} />
            <View style={styles.heroShade} />
            <View style={styles.heroContent}>
              <Text style={styles.heroEyebrow}>DESTAQUE · UNIVERSO MARVEL</Text>
              <Text style={styles.heroTitle}>{featuredMovie.title}</Text>
              <Text numberOfLines={2} style={styles.heroDescription}>
                {featuredMovie.description}
              </Text>
              <View style={styles.heroActions}>
                <Pressable
                  style={styles.heroPlayButton}
                  onPress={() => void openTrailer(featuredMovie)}
                  accessibilityRole="button"
                >
                  <Text style={styles.heroPlayText}>▶  Assistir trailer</Text>
                </Pressable>
                <Pressable
                  style={styles.heroInfoButton}
                  onPress={() => setSelected(featuredMovie)}
                  accessibilityRole="button"
                >
                  <Text style={styles.heroInfoText}>ⓘ  Mais informações</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Buscar filmes"
            placeholderTextColor="#7A7A89"
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} accessibilityLabel="Limpar busca">
              <Text style={styles.clearSearch}>×</Text>
            </Pressable>
          )}
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.genreRow}
        >
          {genres.map((item) => (
            <Pressable
              key={item}
              onPress={() => setGenre(item)}
              style={[styles.genreChip, genre === item && styles.genreChipActive]}
              accessibilityRole="button"
              accessibilityState={{ selected: genre === item }}
            >
              <Text style={[styles.genreText, genre === item && styles.genreTextActive]}>
                {genreLabels[item]}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            {genre === 'All' ? (query ? 'Resultados da busca' : 'Explore o catálogo') : `${genreLabels[genre]} filmes`}
          </Text>
        </View>

        {filteredMovies.length > 0 ? (
          showFeatured ? (
            <>
              <MovieRail
                title="Marvel em destaque"
                movies={marvelMovies}
                favorites={favorites}
                onFavorite={toggleFavorite}
                onSelect={selectMovie}
              />
              <MovieRail
                title="Mais filmes para descobrir"
                movies={otherMovies}
                favorites={favorites}
                onFavorite={toggleFavorite}
                onSelect={selectMovie}
              />
            </>
          ) : (
            <MovieRail
              title={genre === 'All' ? 'Filmes encontrados' : `${genreLabels[genre]} filmes`}
              movies={filteredMovies}
              favorites={favorites}
              onFavorite={toggleFavorite}
              onSelect={selectMovie}
            />
          )
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>◷</Text>
            <Text style={styles.emptyTitle}>Nenhum filme encontrado</Text>
            <Text style={styles.emptyText}>Tente outro título ou categoria.</Text>
          </View>
        )}
      </ScrollView>

      <Modal
        visible={selected !== null}
        transparent
        animationType="slide"
        onRequestClose={() => {
          setSelected(null);
          setTrailerVisible(false);
        }}
      >
        {selected && (
          <View style={styles.modalBackdrop}>
            <Pressable
              style={styles.modalDismiss}
              onPress={() => {
                setSelected(null);
                setTrailerVisible(false);
              }}
            />
            <View style={styles.modalSheet}>
              <View style={styles.modalHandle} />
              <ScrollView showsVerticalScrollIndicator={false}>
                <View
                  style={[
                    styles.modalImage,
                    { backgroundColor: selected.accentTwo },
                  ]}
                >
                  <View
                    style={[
                      styles.modalOrb,
                      { backgroundColor: selected.accent },
                    ]}
                  />
                  <Text style={styles.modalArtworkTitle}>{selected.title}</Text>
                </View>
                {trailerVisible && selected.trailerId && (
                  <View style={styles.playerWrap}>
                    <TrailerPlayer movie={selected} />
                  </View>
                )}
                <View style={styles.modalBody}>
                  <View style={styles.modalTitleRow}>
                    <Text style={styles.modalTitle}>{selected.title}</Text>
                    <Pressable
                      style={[
                        styles.modalFavorite,
                        favorites.includes(selected.id) && styles.modalFavoriteActive,
                      ]}
                      onPress={() => toggleFavorite(selected.id)}
                      accessibilityRole="button"
                      accessibilityState={{ selected: favorites.includes(selected.id) }}
                      accessibilityLabel={
                        favorites.includes(selected.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos'
                      }
                    >
                      <Text style={styles.modalFavoriteText}>
                        {favorites.includes(selected.id) ? '♥' : '♡'}
                      </Text>
                    </Pressable>
                  </View>
                  <View style={styles.modalMetaRow}>
                    <Text style={styles.modalRating}>★ {selected.rating}</Text>
                    <Text style={styles.modalMeta}>{selected.year}</Text>
                    <Text style={styles.modalMeta}>{selected.duration}</Text>
                    <Text style={styles.modalGenre}>{genreLabels[selected.genre]}</Text>
                  </View>
                  <Text style={styles.overviewLabel}>Sinopse</Text>
                  <Text style={styles.description}>{selected.description}</Text>
                  {selected.trailerId && (
                    <Pressable
                      style={styles.watchButton}
                      onPress={() => void openTrailer(selected)}
                      accessibilityRole="button"
                    >
                      <Text style={styles.watchButtonText}>
                        {trailerVisible ? '▶  Reproduzir trailer novamente' : '▶  Assistir trailer oficial'}
                      </Text>
                    </Pressable>
                  )}
                  <Pressable
                    style={[
                      styles.watchButton,
                      styles.listButton,
                      watchlist.includes(selected.id) && styles.watchButtonActive,
                    ]}
                    onPress={() => toggleWatchlist(selected.id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: watchlist.includes(selected.id) }}
                  >
                    <Text style={styles.watchButtonText}>
                      {watchlist.includes(selected.id) ? '✓  Adicionado à minha lista' : '+  Adicionar à minha lista'}
                    </Text>
                  </Pressable>
                </View>
              </ScrollView>
            </View>
          </View>
        )}
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#080808',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#080808',
  },
  content: {
    width: '100%',
    maxWidth: 1280,
    alignSelf: 'center',
    paddingHorizontal: 24,
    paddingBottom: 56,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingBottom: 20,
  },
  eyebrow: {
    color: '#A0A0A0',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 2,
    marginBottom: 5,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  titleAccent: {
    color: '#E50914',
  },
  profileButton: {
    width: 38,
    height: 38,
    borderRadius: 7,
    backgroundColor: '#E50914',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  hero: {
    minHeight: 340,
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'flex-end',
    marginBottom: 22,
  },
  heroOrb: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    top: -180,
    right: -20,
    opacity: 0.76,
  },
  heroShade: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: 'rgba(0,0,0,0.34)',
  },
  heroContent: {
    paddingHorizontal: 24,
    paddingBottom: 24,
    paddingTop: 36,
    maxWidth: 680,
  },
  heroEyebrow: {
    color: '#F3C969',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.8,
    marginBottom: 8,
  },
  heroTitle: {
    color: '#FFFFFF',
    fontSize: 36,
    lineHeight: 40,
    fontWeight: '900',
    marginBottom: 8,
  },
  heroDescription: {
    maxWidth: 520,
    color: '#E2E2E2',
    fontSize: 14,
    lineHeight: 21,
  },
  heroActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 18,
  },
  heroPlayButton: {
    minHeight: 42,
    paddingHorizontal: 17,
    borderRadius: 5,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroPlayText: {
    color: '#111111',
    fontSize: 14,
    fontWeight: '900',
  },
  heroInfoButton: {
    minHeight: 42,
    paddingHorizontal: 17,
    borderRadius: 5,
    backgroundColor: 'rgba(109,109,110,0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroInfoText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  searchBox: {
    height: 48,
    borderRadius: 5,
    backgroundColor: '#1B1B1B',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
  },
  searchIcon: {
    color: '#B3B3B3',
    fontSize: 24,
    width: 29,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 15,
  },
  clearSearch: {
    color: '#A6A6B2',
    fontSize: 24,
  },
  genreRow: {
    gap: 8,
    paddingTop: 13,
    paddingBottom: 22,
  },
  genreChip: {
    height: 34,
    paddingHorizontal: 15,
    borderRadius: 4,
    backgroundColor: '#242424',
    alignItems: 'center',
    justifyContent: 'center',
  },
  genreChipActive: {
    backgroundColor: '#E50914',
  },
  genreText: {
    color: '#D0D0D0',
    fontWeight: '700',
  },
  genreTextActive: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: '900',
  },
  movieCount: {
    color: '#888888',
    fontSize: 13,
  },
  rail: {
    marginBottom: 20,
  },
  railContent: {
    paddingRight: 16,
  },
  card: {
    width: 152,
    marginRight: 12,
  },
  posterWrap: {
    height: 218,
    borderRadius: 5,
    overflow: 'hidden',
    backgroundColor: '#242424',
  },
  posterPressArea: {
    width: '100%',
    height: '100%',
  },
  poster: {
    width: '100%',
    height: '100%',
    alignItems: 'flex-start',
    justifyContent: 'flex-end',
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingBottom: 32,
  },
  posterOrb: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    top: -48,
    right: -55,
    opacity: 0.68,
  },
  posterSmallOrb: {
    position: 'absolute',
    width: 78,
    height: 78,
    borderRadius: 39,
    top: 60,
    left: 18,
    borderWidth: 2,
    opacity: 0.55,
  },
  posterFranchise: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginBottom: 6,
    opacity: 0.85,
  },
  posterTitle: {
    color: '#FFFFFF',
    width: '100%',
    textAlign: 'left',
    fontSize: 20,
    lineHeight: 22,
    fontWeight: '900',
    letterSpacing: 0.2,
    zIndex: 1,
  },
  ratingBadge: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    height: 30,
    borderRadius: 15,
    paddingHorizontal: 9,
    backgroundColor: 'rgba(0,0,0,0.82)',
    flexDirection: 'row',
    alignItems: 'center',
  },
  ratingStar: {
    color: '#FFC857',
    marginRight: 4,
  },
  ratingText: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 12,
  },
  favoriteButton: {
    position: 'absolute',
    right: 9,
    top: 9,
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(0,0,0,0.72)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  favoriteText: {
    color: '#FFFFFF',
    fontSize: 20,
  },
  movieTitle: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '700',
    marginTop: 9,
  },
  movieMeta: {
    color: '#999999',
    fontSize: 12,
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 70,
  },
  emptyIcon: {
    color: '#E50914',
    fontSize: 42,
  },
  emptyTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
    marginTop: 10,
  },
  emptyText: {
    color: '#858592',
    marginTop: 6,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.82)',
    justifyContent: 'flex-end',
  },
  modalDismiss: {
    flex: 1,
  },
  modalSheet: {
    maxHeight: '82%',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    backgroundColor: '#181818',
    overflow: 'hidden',
  },
  modalHandle: {
    position: 'absolute',
    top: 8,
    alignSelf: 'center',
    zIndex: 2,
    width: 42,
    height: 4,
    borderRadius: 2,
    backgroundColor: 'rgba(255,255,255,0.45)',
  },
  modalImage: {
    width: '100%',
    height: 260,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  modalOrb: {
    position: 'absolute',
    width: 330,
    height: 330,
    borderRadius: 165,
    right: -110,
    bottom: -175,
    opacity: 0.78,
  },
  modalArtworkTitle: {
    color: '#FFFFFF',
    width: '70%',
    textAlign: 'center',
    fontSize: 32,
    lineHeight: 36,
    fontWeight: '900',
    zIndex: 1,
  },
  playerWrap: {
    width: '100%',
    minHeight: 220,
    backgroundColor: '#000000',
  },
  modalBody: {
    padding: 20,
  },
  modalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalTitle: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: '800',
  },
  modalFavorite: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#292929',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalFavoriteActive: {
    backgroundColor: '#E50914',
  },
  modalFavoriteText: {
    color: '#FFFFFF',
    fontSize: 21,
  },
  modalMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  modalRating: {
    color: '#FFC857',
    fontWeight: '800',
  },
  modalMeta: {
    color: '#A7A7B3',
  },
  modalGenre: {
    color: '#FFFFFF',
    backgroundColor: '#292929',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  overviewLabel: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '800',
    marginTop: 22,
  },
  description: {
    color: '#ADADB8',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 8,
  },
  watchButton: {
    height: 54,
    borderRadius: 16,
    backgroundColor: '#7C5CFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 22,
  },
  watchButtonActive: {
    backgroundColor: '#333333',
  },
  listButton: {
    marginTop: 10,
    backgroundColor: '#333333',
  },
  watchButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
