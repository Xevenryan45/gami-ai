import numpy as np

print("GAMI INTELLIGENCE LAB")
print("=====================\n")

# Some weighted sums from neurons
values = np.array([-5, -2, 0, 3, 7])

# ReLU activation function
def relu(x):
    return np.maximum(0, x)


# Apply ReLU
outputs = relu(values)

print("Original values:", values)
print("After ReLU:", outputs)

print("\nExperiment completed!")
