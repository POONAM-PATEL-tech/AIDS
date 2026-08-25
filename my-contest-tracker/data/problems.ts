export type ProblemSolution = {
  title: string;
  approach: string;
  code: string;
};

export type Problem = {
  id: string;
  subject: string;
  contest: string;
  title: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  constraints: string[];
  sampleInput: string;
  sampleOutput: string;
  solutionApproach: string;
  code: string;
  language: string;
  solutions?: ProblemSolution[];
};

export const problems: Problem[] = [
  {
    id: 'next-greater-element-71',
    subject: 'Design and Analysis of Algorithm',
    contest: 'M.Tech Test Lab 2',
    title: 'Next Greater Element 71',
    difficulty: 'Medium',
    description: 'You are given an integer array `A` of size `N`. For every element in the array, find the first greater element to its right. If there is no greater element to the right, return `-1`.',
    constraints: ['1 <= N <= 10^5', '-10^9 <= A[i] <= 10^9'],
    sampleInput: '6\n4 5 2 10 8 7',
    sampleOutput: '5 10 10 -1 -1 -1',
    solutionApproach: 'Stack-based O(N) time complexity.',
    code: "n = int(input())\narr = list(map(int, input().split()))\n\nresult = [-1] * n\nstack = []\n\nfor i in range(n):\n    while stack and arr[i] > arr[stack[-1]]:\n        index = stack.pop()\n        result[index] = arr[i]\n    stack.append(i)\n\nprint(*(result))",
    language: 'Python 3',
  },
  {
    id: 'balanced-array',
    subject: 'Design and Analysis of Algorithm',
    contest: 'M.Tech Test Lab 2',
    title: 'Balanced Array',
    difficulty: 'Easy',
    description: 'Given an array of integers, determine whether the sum of the left half and right half is equal after balancing the array around the center.',
    constraints: ['1 <= N <= 10^5', '-10^9 <= A[i] <= 10^9'],
    sampleInput: '8\n1 -1 1 1 -1 -1 1 -1',
    sampleOutput: '8',
    solutionApproach: 'Use prefix sums or a simple balanced check with the center as the pivot.',
    code: "n = int(input())\narr = list(map(int, input().split()))\n\nleft = sum(arr[:n//2])\nright = sum(arr[n//2:])\n\nprint('YES' if left == right else 'NO')",
    language: 'Python 3',
    solutions: [
      {
        title: 'Brute Force Solution',
        approach: 'Check every subarray starting from each index, accumulate the sum, and update the maximum valid length whenever the sum becomes zero.',
        code: "# Enter your code here. Read input from STDIN. Print output to STDOUT\nn = int(input())\narr = list(map(int,input().split()))\n\nmax_count=0\nfor i in range(n-1):\n    j=i+1\n    sum=arr[i]\n    count =1 \n    while j<n:\n        sum=sum+arr[j]\n        if sum==0:\n            count=j-i+1\n            max_count= max(max_count,count)\n        j=j+1\nprint(max_count)",
      },
      {
        title: 'Stack-Based Solution',
        approach: 'Use a stack to track prefix sums and find the longest zero-sum segment efficiently in O(N) time.',
        code: "n = int(input())\narr = list(map(int, input().split()))\n\nstack = [-1]\nprefix_sum = 0\nmax_len = 0\n\nfor i, value in enumerate(arr):\n    prefix_sum += value\n    while stack and prefix_sum == 0:\n        max_len = max(max_len, i - stack[-1])\n        stack.pop()\n    stack.append(i)\n\nprint(max_len)",
      },
    ],
  },
  {
    id: 'array-hunt-2',
    subject: 'Design and Analysis of Algorithm',
    contest: 'M.Tech Test Lab 1',
    title: 'Array Hunt 2',
    difficulty: 'Easy',
    description: 'You are given an integer array and a target value. Your task is to perform a linear search on the array to find the target. Scan the array from left to right and return the index of the first occurrence of the target. If the target is not present, print -1.',
    constraints: ['1 <= N <= 100000', '-10^9 <= A[i] <= 10^9', '-10^9 <= X <= 10^9'],
    sampleInput: '5\n2 4 6 8 10\n8',
    sampleOutput: '3',
    solutionApproach: 'Linear search from left to right. Time complexity is O(N).',
    code: "n = int(input())\narr = list(map(int, input().split()))\nx = int(input())\n\nfor i in range(n):\n    if arr[i] == x:\n        print(i)\n        break\nelse:\n    print(-1)",
    language: 'Python 3',
    solutions: [
      {
        title: 'Linear Search Solution',
        approach: 'Check each element from left to right until the target is found. Return the first index if present, else -1.',
        code: "n = int(input())\narr = list(map(int, input().split()))\nx = int(input())\n\nfor i in range(n):\n    if arr[i] == x:\n        print(i)\n        break\nelse:\n    print(-1)",
      },
    ],
  },
  {
    id: 'find-minimum-and-maximum-in-an-array-2-1',
    subject: 'Design and Analysis of Algorithm',
    contest: 'M.Tech Test Lab 1',
    title: 'Find Minimum and Maximum in an Array 2',
    difficulty: 'Easy',
    description: 'You are given an array of integers. Your task is to determine the minimum and maximum element present in the array.',
    constraints: ['1 <= N <= 100000', '-10^9 <= A[i] <= 10^9'],
    sampleInput: '5\n1 2 3 4 5',
    sampleOutput: '1 5',
    solutionApproach: 'Traverse the array once, updating the minimum and maximum values. Time complexity is O(N).',
    code: "n = int(input())\narr = list(map(int, input().split()))\n\nminimum = arr[0]\nmaximum = arr[0]\n\nfor value in arr[1:]:\n    if value < minimum:\n        minimum = value\n    if value > maximum:\n        maximum = value\n\nprint(minimum, maximum)",
    language: 'Python 3',
    solutions: [
      {
        title: 'Single Pass Solution',
        approach: 'Track the smallest and largest values while scanning the array once.',
        code: "n = int(input())\narr = list(map(int, input().split()))\n\nminimum = arr[0]\nmaximum = arr[0]\n\nfor value in arr[1:]:\n    if value < minimum:\n        minimum = value\n    if value > maximum:\n        maximum = value\n\nprint(minimum, maximum)",
      },
    ],
  },
];

export function getAllProblems() {
  return problems;
}

export function getProblemById(id: string) {
  return problems.find((problem) => problem.id === id) ?? null;
}
