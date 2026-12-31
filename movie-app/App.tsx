import { StatusBar } from 'expo-status-bar';
import { useMemo, useState } from 'react';
import {
  Modal,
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
  duration: string;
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
];

const genres = ['All', 'Sci-Fi', 'Action', 'Comedy'];

export default function App() {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');
  const [selected, setSelected] = useState<Movie | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [watchlist, setWatchlist] = useState<number[]>([]);

  const filteredMovies = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return movies.filter((movie) => {
      const matchesGenre = genre === 'All' || movie.genre === genre;
      const matchesQuery =
        !normalizedQuery ||
        movie.title.toLowerCase().includes(normalizedQuery) ||
        movie.genre.toLowerCase().includes(normalizedQuery);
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
            <Text style={styles.eyebrow}>Discover</Text>
            <Text style={styles.title}>Movie Night</Text>
          </View>
          <View style={styles.profileButton} accessibilityLabel="Profile for JD">
            <Text style={styles.profileText}>JD</Text>
          </View>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search movies"
            placeholderTextColor="#7A7A89"
            style={styles.searchInput}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} accessibilityLabel="Clear search">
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
                {item}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>{genre === 'All' ? 'Popular now' : `${genre} movies`}</Text>
          <Text style={styles.movieCount}>{filteredMovies.length} titles</Text>
        </View>

        {filteredMovies.length > 0 ? (
          <View style={styles.grid}>
            {filteredMovies.map((movie) => (
              <View key={movie.id} style={styles.card}>
                <View style={styles.posterWrap}>
                  <Pressable
                    style={styles.posterPressArea}
                    onPress={() => setSelected(movie)}
                    accessibilityRole="button"
                    accessibilityLabel={`View details for ${movie.title}`}
                  >
                    <View
                      style={[
                        styles.poster,
                        { backgroundColor: movie.accentTwo },
                      ]}
                    >
                      <View
                        style={[
                          styles.posterOrb,
                          { backgroundColor: movie.accent },
                        ]}
                      />
                      <Text numberOfLines={2} style={styles.posterTitle}>{movie.title}</Text>
                    </View>
                  </Pressable>
                  <View style={styles.ratingBadge}>
                    <Text style={styles.ratingStar}>★</Text>
                    <Text style={styles.ratingText}>{movie.rating}</Text>
                  </View>
                  <Pressable
                    style={styles.favoriteButton}
                    onPress={() => toggleFavorite(movie.id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: favorites.includes(movie.id) }}
                    accessibilityLabel={
                      favorites.includes(movie.id) ? 'Remove from favorites' : 'Add to favorites'
                    }
                  >
                    <Text style={styles.favoriteText}>
                      {favorites.includes(movie.id) ? '♥' : '♡'}
                    </Text>
                  </Pressable>
                </View>
                <Pressable onPress={() => setSelected(movie)} accessibilityRole="button">
                  <Text numberOfLines={1} style={styles.movieTitle}>{movie.title}</Text>
                  <Text style={styles.movieMeta}>{movie.year} · {movie.genre}</Text>
                </Pressable>
              </View>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>◷</Text>
            <Text style={styles.emptyTitle}>No movies found</Text>
            <Text style={styles.emptyText}>Try another title or category.</Text>
          </View>
        )}
      </ScrollView>

      <Modal visible={selected !== null} transparent animationType="slide" onRequestClose={() => setSelected(null)}>
        {selected && (
          <View style={styles.modalBackdrop}>
            <Pressable style={styles.modalDismiss} onPress={() => setSelected(null)} />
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
                        favorites.includes(selected.id) ? 'Remove from favorites' : 'Add to favorites'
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
                    <Text style={styles.modalGenre}>{selected.genre}</Text>
                  </View>
                  <Text style={styles.overviewLabel}>Overview</Text>
                  <Text style={styles.description}>{selected.description}</Text>
                  <Pressable
                    style={[
                      styles.watchButton,
                      watchlist.includes(selected.id) && styles.watchButtonActive,
                    ]}
                    onPress={() => toggleWatchlist(selected.id)}
                    accessibilityRole="button"
                    accessibilityState={{ selected: watchlist.includes(selected.id) }}
                  >
                    <Text style={styles.watchButtonText}>
                      {watchlist.includes(selected.id) ? 'Added to watchlist' : 'Add to watchlist'}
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
    backgroundColor: '#111116',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#111116',
  },
  content: {
    paddingHorizontal: 20,
    paddingBottom: 36,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 18,
    paddingBottom: 18,
  },
  eyebrow: {
    color: '#9C9CAB',
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 3,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 28,
    fontWeight: '800',
  },
  profileButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#7C5CFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  profileText: {
    color: '#FFFFFF',
    fontWeight: '800',
  },
  searchBox: {
    height: 54,
    borderRadius: 16,
    backgroundColor: '#1D1D25',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  searchIcon: {
    color: '#A6A6B2',
    fontSize: 24,
    width: 29,
  },
  searchInput: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  clearSearch: {
    color: '#A6A6B2',
    fontSize: 24,
  },
  genreRow: {
    gap: 9,
    paddingTop: 16,
    paddingBottom: 22,
  },
  genreChip: {
    height: 38,
    paddingHorizontal: 18,
    borderRadius: 19,
    backgroundColor: '#1D1D25',
    alignItems: 'center',
    justifyContent: 'center',
  },
  genreChipActive: {
    backgroundColor: '#7C5CFF',
  },
  genreText: {
    color: '#A6A6B2',
    fontWeight: '700',
  },
  genreTextActive: {
    color: '#FFFFFF',
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 14,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
  },
  movieCount: {
    color: '#777785',
    fontSize: 13,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    marginBottom: 22,
  },
  posterWrap: {
    height: 236,
    borderRadius: 18,
    overflow: 'hidden',
    backgroundColor: '#24242D',
  },
  posterPressArea: {
    width: '100%',
    height: '100%',
  },
  poster: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  posterOrb: {
    position: 'absolute',
    width: 210,
    height: 210,
    borderRadius: 105,
    top: -65,
    right: -70,
    opacity: 0.72,
  },
  posterTitle: {
    color: '#FFFFFF',
    width: '78%',
    textAlign: 'center',
    fontSize: 24,
    lineHeight: 28,
    fontWeight: '900',
    letterSpacing: 0.8,
    zIndex: 1,
  },
  ratingBadge: {
    position: 'absolute',
    left: 10,
    bottom: 10,
    height: 30,
    borderRadius: 15,
    paddingHorizontal: 9,
    backgroundColor: 'rgba(17,17,22,0.88)',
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
    backgroundColor: 'rgba(17,17,22,0.78)',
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
    fontWeight: '800',
    marginTop: 9,
  },
  movieMeta: {
    color: '#858592',
    fontSize: 12,
    marginTop: 4,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 70,
  },
  emptyIcon: {
    color: '#7C5CFF',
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
    backgroundColor: 'rgba(0,0,0,0.68)',
    justifyContent: 'flex-end',
  },
  modalDismiss: {
    flex: 1,
  },
  modalSheet: {
    maxHeight: '82%',
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    backgroundColor: '#181820',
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
    backgroundColor: '#292934',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalFavoriteActive: {
    backgroundColor: '#7C5CFF',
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
    backgroundColor: '#292934',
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
    backgroundColor: '#3D365E',
  },
  watchButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '800',
  },
});
