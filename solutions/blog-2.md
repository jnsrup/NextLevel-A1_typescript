<<<<Interface Duplication>>>

When we building a larger applications, we often find "Master Interface" that represents a complete data entity. Different part of our application usually only need a subset of that data. 
without utility type, we often manually recreate those slice. 

>> using Pick 
pick allows us to choose exactly which properties we want to keep. this is very helpful when we need a vary small, specific slice of a large object.

>>Using Omit
Omit allows us to take everything execept specific properties. this is perfect for sanitized types where we want to remove sensitive data like password or tokenId.
