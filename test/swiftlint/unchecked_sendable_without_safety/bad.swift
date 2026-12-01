final class Cache: @unchecked Sendable {} // ✗

// Holds images.
final class ImageCache: @unchecked Sendable {} // ✗

final class Store: @unchecked Sendable { // SAFETY without a colon // ✗
}
