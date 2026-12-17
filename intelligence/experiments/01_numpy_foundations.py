import numpy as np

# =====================================
# GAMI - Intelligence Experiment 01
# Understanding NumPy and AI mathematics
# =====================================

print("GAMI INTELLIGENCE LAB")
print("=====================\n")

# 1. A normal Python list
numbers = [1, 2, 3, 4, 5]

# 2. Convert the list into a NumPy array
array = np.array(numbers)

print("1. NumPy Array:")
print(array)

# 3. Multiply every element by 2
doubled = array * 2

print("\n2. Array multiplied by 2:")
print(doubled)

# 4. Create a vector
vector = np.array([2, 4, 6])

print("\n3. Vector:")
print(vector)

# 5. Create a matrix
matrix = np.array([
    [1, 2],
    [3, 4]
])

print("\n4. Matrix:")
print(matrix)

# 6. Matrix multiplication
result = np.dot(matrix, matrix)

print("\n5. Matrix multiplied by itself:")
print(result)

print("\nExperiment completed successfully!")
