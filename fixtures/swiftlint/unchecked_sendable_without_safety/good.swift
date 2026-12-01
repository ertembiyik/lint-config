// SAFETY: every stored property is guarded by `lock`.
final class Cache: @unchecked Sendable {}

final class Store: @unchecked Sendable { // SAFETY: immutable after init.
}

final class Model: Sendable {}

// @unchecked Sendable in a comment stays quiet

// SAFETY: every stored property is guarded by `lock`.
@available(iOS 17, *)
final class Wrapped<Value>:
    @unchecked Sendable {}
